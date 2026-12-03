#!/usr/bin/env node
// Refreshes the numbers, reel covers and featured reel on /hireme from the Robot studio on this Mac.
//
//   node scripts/hireme-stats.mjs        (Robot must be running: http://localhost:4517)
//
// Writes src/data/hireme-stats.json and public/media/hireme/. Nothing is sent anywhere:
// it reads Robot's own local API (the same one its Stats page uses) and the reel folders on disk.
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ROBOT = process.env.ROBOT_URL || 'http://localhost:4517';
const REELS = process.env.ROBOT_REELS || join(homedir(), 'Documents/Robot/InstragramReels');
const OUT_JSON = join(ROOT, 'src/data/hireme-stats.json');
const OUT_MEDIA = join(ROOT, 'public/media/hireme');
const WALL = { 'connect.stack': 10, thecontextworld: 8, syncartofficial: 2 }; // covers on the hero wall, per account
const WALL_DEFAULT = 3;

const get = async (path) => {
  const res = await fetch(ROBOT + path);
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  return res.json();
};
const ffmpeg = (args) => run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const shortcode = (permalink) => permalink.replace(/\/$/, '').split('/').pop();
const headline = (caption) => (caption || '').split('\n')[0].replace(/\s+/g, ' ').trim();
// cut by character, not by UTF-16 unit, so an emoji at the cut is never left as half a pair
const clip = (text, max = 96) => { const chars = [...text]; return chars.length > max ? chars.slice(0, max - 1).join('').trimEnd() + '…' : text; };
const sum = (list, key) => list.reduce((n, x) => n + (x[key] || 0), 0);

let state;
try {
  state = await get('/api/state');
} catch (err) {
  console.error(`Robot is not answering at ${ROBOT} (${err.message}). Start it with: cd ~/Documents/Robot && npm start`);
  process.exit(1);
}

const accounts = [];
const all = [];
for (const acct of state.settings.instagramAccounts || []) {
  const s = await get(`/api/stats?account=${acct.userId}`);
  if (!s.connected || !s.account) continue;
  const media = (s.media || []).filter((m) => m.type === 'REELS');
  const counted = media.filter((m) => m.views > 0);
  const watched = counted.filter((m) => m.watchMs > 0);
  const history = (s.history || []).map((h) => ({ at: h.at, followers: h.followers }));
  const username = s.account.username;
  media.forEach((m) => all.push({ ...m, username }));
  accounts.push({
    username,
    url: `https://www.instagram.com/${username}/`,
    followers: s.account.followers,
    followersStart: history[0]?.followers ?? s.account.followers,
    history,
    reels: media.length,
    views: sum(media, 'views'),
    reach: sum(media, 'reach'),
    shares: sum(media, 'shares'),
    saves: sum(media, 'saves'),
    likes: sum(media, 'likes'),
    // the mean of each reel's own average watch time: the figure Robot's Stats page shows
    avgWatch: watched.length ? +(sum(watched, 'watchMs') / watched.length / 1000).toFixed(1) : 0,
  });
}
if (!all.length) {
  console.error('Robot returned no reels with numbers. Open its Stats page once, then run this again.');
  process.exit(1);
}

all.sort((a, b) => a.at - b.at);
const first = all[0].at;
const last = all[all.length - 1].at;
const best = all.reduce((a, b) => (b.views > a.views ? b : a));
const bestAccount = accounts.find((a) => a.username === best.username);

/* ——— the best reel's own story: when it was made, how long it took, what it did to the account ——— */
const story = { headlineAt: null, source: null, startedAt: null, finishedAt: null, postedAt: best.at };
const bestDir = join(REELS, best.robot?.reelId || '');
try {
  const studio = JSON.parse(await readFile(join(bestDir, 'studio.json'), 'utf8'));
  story.startedAt = studio.run?.startedAt ?? null;
  story.finishedAt = studio.run?.finishedAt ?? null;
  story.postedAt = studio.post?.at ?? best.at;
  // Robot notes when the news headline it started from was published: "…published 2 Dec, 16:41 (Reuters)…"
  const m = /published (\d{1,2} \w{3}), (\d{1,2}:\d{2}) \(([^)]+)\)/.exec(studio.inputs?.notes || '');
  if (m) {
    const year = new Date(story.postedAt).getFullYear();
    const at = Date.parse(`${m[1]} ${year} ${m[2]} GMT+0530`);
    if (!Number.isNaN(at) && at < story.postedAt) { story.headlineAt = at; story.source = m[3]; }
  }
} catch { /* an older reel without a studio.json: the timeline just shows when it was posted */ }
const before = [...(bestAccount?.history || [])].reverse().find((h) => h.at < story.postedAt);

/* ——— media: covers for the wall, plus the best reel as a small video ——— */
await mkdir(join(OUT_MEDIA, 'reels'), { recursive: true });
const wall = [];
for (const acct of accounts) {
  const picks = all
    .filter((m) => m.username === acct.username && m.views > 0 && m.robot?.reelId && existsSync(join(REELS, m.robot.reelId, 'cover.jpg')))
    .sort((a, b) => b.views - a.views)
    .slice(0, WALL[acct.username] ?? WALL_DEFAULT);
  wall.push(...picks);
}
if (!wall.includes(best)) wall.unshift(best);

const credits = [];
const keep = new Set();
for (const m of wall) {
  const code = shortcode(m.permalink);
  const dir = join(REELS, m.robot.reelId);
  const file = `${code}.webp`;
  keep.add(file);
  if (!existsSync(join(OUT_MEDIA, 'reels', file))) {
    await ffmpeg(['-i', join(dir, 'cover.jpg'), '-vf', 'scale=432:-2', '-quality', '68', join(OUT_MEDIA, 'reels', file)]);
  }
  // photos in a reel are credited in its caption; carry the credits to the page that shows the cover
  try {
    const caption = await readFile(join(dir, 'caption.txt'), 'utf8');
    const block = caption.split(/Photo credits?:/i)[1];
    if (block) {
      for (const line of block.split('\n')) {
        const c = line.replace(/^[-–•\s]+/, '').trim();
        if (c && !c.startsWith('#') && !credits.includes(c)) credits.push(c);
      }
    }
  } catch { /* no caption file, nothing to credit */ }
}
for (const f of await readdir(join(OUT_MEDIA, 'reels'))) {
  if (!keep.has(f)) await rm(join(OUT_MEDIA, 'reels', f));
}

const bestCode = shortcode(best.permalink);
const bestVideo = `best-${bestCode}.mp4`;
const bestPoster = `best-${bestCode}.webp`;
let hasVideo = existsSync(join(OUT_MEDIA, bestVideo));
if (!hasVideo && existsSync(join(bestDir, 'reel.mp4'))) {
  await ffmpeg(['-i', join(bestDir, 'reel.mp4'), '-vf', 'scale=540:-2,fps=30', '-c:v', 'libx264', '-preset', 'slow', '-crf', '30',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '64k', '-ac', '1', join(OUT_MEDIA, bestVideo)]);
  hasVideo = true;
}
if (!existsSync(join(OUT_MEDIA, bestPoster)) && existsSync(join(bestDir, 'cover.jpg'))) {
  await ffmpeg(['-i', join(bestDir, 'cover.jpg'), '-vf', 'scale=540:-2', '-quality', '72', join(OUT_MEDIA, bestPoster)]);
}
for (const f of await readdir(OUT_MEDIA)) {
  if (f.startsWith('best-') && f !== bestVideo && f !== bestPoster) await rm(join(OUT_MEDIA, f));
}

const data = {
  asOf: Date.now(),
  first,
  last,
  days: Math.round((last - first) / 86400000) + 1,
  made: state.reels.length,
  posted: all.length,
  busiestDay: Math.max(...Object.values(all.reduce((d, m) => {
    const k = new Date(m.at + 19800000).toISOString().slice(0, 10); // IST calendar day
    d[k] = (d[k] || 0) + 1;
    return d;
  }, {}))),
  totals: {
    views: sum(all, 'views'),
    shares: sum(all, 'shares'),
    saves: sum(all, 'saves'),
    likes: sum(all, 'likes'),
    interactions: sum(all, 'interactions'),
  },
  accounts,
  best: {
    title: headline(best.caption),
    url: best.permalink,
    username: best.username,
    views: best.views,
    reach: best.reach,
    shares: best.shares,
    saves: best.saves,
    likes: best.likes,
    watch: +(best.watchMs / 1000).toFixed(1),
    video: hasVideo ? `media/hireme/${bestVideo}` : null,
    poster: `media/hireme/${bestPoster}`,
    followersBefore: before?.followers ?? null,
    followersNow: bestAccount?.followers ?? null,
    ...story,
  },
  // one entry per posted reel, oldest first: the chart
  reels: all.map((m) => ({
    at: m.at,
    views: m.views,
    reach: m.reach,
    shares: m.shares,
    watch: +(m.watchMs / 1000).toFixed(1),
    account: m.username,
    title: clip(headline(m.caption)),
    url: m.permalink,
  })),
  wall: wall.map((m) => ({
    src: `media/hireme/reels/${shortcode(m.permalink)}.webp`,
    title: clip(headline(m.caption)),
    views: m.views,
    account: m.username,
    url: m.permalink,
  })),
  credits,
};

await mkdir(dirname(OUT_JSON), { recursive: true });
await writeFile(OUT_JSON, JSON.stringify(data, null, 1) + '\n');
console.log(`${data.posted} reels · ${data.totals.views.toLocaleString('en-US')} views · best ${best.views.toLocaleString('en-US')} (@${best.username})`);
console.log(`Wrote ${OUT_JSON.replace(ROOT + '/', '')} and ${wall.length} covers in ${OUT_MEDIA.replace(ROOT + '/', '')}/`);
