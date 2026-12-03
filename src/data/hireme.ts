import { site } from './site';

/** Everything on /hireme that is not a number. The numbers live in hireme-stats.json (node scripts/hireme-stats.mjs). */

export const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

/* ——— icons: 24×24, filled with currentColor ——— */
export const icons: Record<string, string> = {
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  youtube:
    'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  instagram:
    'M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  threads:
    'M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z',
  medium:
    'M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z',
  substack: 'M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z',
  patreon:
    'M22.957 7.21c-.004-3.064-2.391-5.576-5.191-6.482-3.478-1.125-8.064-.962-11.384.604C2.357 3.231 1.093 7.391 1.046 11.54c-.039 3.411.302 12.396 5.369 12.46 3.765.047 4.326-4.804 6.068-7.141 1.24-1.662 2.836-2.132 4.801-2.618 3.376-.836 5.678-3.501 5.673-7.031Z',
  paypal:
    'M7.016 19.198h-4.2a.562.562 0 0 1-.555-.65L5.093.584A.692.692 0 0 1 5.776 0h7.222c3.417 0 5.904 2.488 5.846 5.5-.006.25-.027.5-.066.747A6.794 6.794 0 0 1 12.071 12H8.743a.69.69 0 0 0-.682.583l-.325 2.056-.013.083-.692 4.39-.015.087zM19.79 6.142c-.01.087-.01.175-.023.261a7.76 7.76 0 0 1-7.695 6.598H9.007l-.283 1.795-.013.083-.692 4.39-.134.843-.014.088H6.86l-.497 3.15a.562.562 0 0 0 .555.65h3.612c.34 0 .63-.249.683-.585l.952-6.031a.692.692 0 0 1 .683-.584h2.126a6.793 6.793 0 0 0 6.707-5.752c.306-1.95-.466-3.744-1.89-4.906z',
  // Gumroad: a round coin with a G — drawn here, not the official mark
  gumroad:
    'M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22Zm.2 4.6c2.9 0 4.9 1.6 5.4 4.1h-2.8c-.4-1-1.3-1.7-2.6-1.7-2 0-3.2 1.6-3.2 4s1.2 4 3.2 4c1.6 0 2.6-.9 2.9-2.3h-3v-2.1h5.7v6.5h-2.3v-1.5c-.8 1.1-2.1 1.8-3.9 1.8-3.4 0-5.6-2.6-5.6-6.4s2.4-6.4 6.2-6.4Z',
  portfolio: 'M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1 2v12h16V6H4Zm6 2.6 5.5 3.4-5.5 3.4V8.6Z',
  apps: 'M4 3h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 2v4h4V5H5Zm9-2h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 2v4h4V5h-4ZM4 13h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Zm1 2v4h4v-4H5Zm11-2h2v3h3v2h-3v3h-2v-3h-3v-2h3v-3Z',
  mail: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 3.1V17h16V8.1l-8 5.3-8-5.3ZM5.6 7l6.4 4.2L18.4 7H5.6Z',
};

/* ——— links, grouped by what a visitor wants to do ——— */
export interface LinkItem {
  icon: keyof typeof icons;
  name: string;
  handle: string;
  href: string;
  note: string;
  /** Instagram username whose live numbers go on the tile */
  account?: string;
}
export const linkGroups: { label: string; items: LinkItem[] }[] = [
  {
    label: 'Watch',
    items: [
      { icon: 'instagram', name: 'Instagram', handle: '@connect.stack', href: 'https://www.instagram.com/connect.stack/', note: 'AI and tech news, in Hinglish', account: 'connect.stack' },
      { icon: 'instagram', name: 'Instagram', handle: '@thecontextworld', href: 'https://www.instagram.com/thecontextworld/', note: 'Cricket, news and the context behind it', account: 'thecontextworld' },
      { icon: 'instagram', name: 'Instagram', handle: '@syncartofficial', href: 'https://www.instagram.com/syncartofficial/', note: 'Motion loops, drawn in code', account: 'syncartofficial' },
      { icon: 'youtube', name: 'YouTube', handle: '@rohitsainier', href: 'https://www.youtube.com/@rohitsainier', note: 'Demos, builds and longer videos' },
      { icon: 'threads', name: 'Threads', handle: '@connect.stack', href: 'https://www.threads.com/@connect.stack', note: 'Short takes on AI, as it happens' },
      { icon: 'x', name: 'X', handle: '@rohitsainier', href: 'https://x.com/rohitsainier', note: 'What I am building this week' },
    ],
  },
  {
    label: 'Use',
    items: [
      { icon: 'portfolio', name: 'Portfolio', handle: 'rohitsainier.github.io', href: 'https://rohitsainier.github.io/', note: 'Case studies and live experiments' },
      { icon: 'apps', name: 'Apps & tools', handle: '11 products', href: 'https://rohitsainier.github.io/pages/', note: 'Mac and iPhone apps, extensions, CLIs' },
      { icon: 'github', name: 'GitHub', handle: '@rohitsainier', href: 'https://github.com/rohitsainier', note: 'The open-source ones, in full' },
      { icon: 'gumroad', name: 'Gumroad', handle: 'rohitsainier', href: 'https://rohitsainier.gumroad.com/', note: 'Things I sell' },
    ],
  },
  {
    label: 'Read',
    items: [
      { icon: 'medium', name: 'Medium', handle: '@rohitsainier', href: 'https://medium.com/@rohitsainier', note: 'How each product was built' },
      { icon: 'substack', name: 'Substack', handle: '@rohitsainier', href: 'https://substack.com/@rohitsainier', note: 'Notes on AI, video and shipping' },
    ],
  },
  {
    label: 'Work with me',
    items: [
      { icon: 'linkedin', name: 'LinkedIn', handle: 'in/rohitsainier', href: 'https://www.linkedin.com/in/rohitsainier/', note: 'The full work history' },
      { icon: 'patreon', name: 'Patreon', handle: 'rohitsainier', href: 'https://www.patreon.com/c/rohitsainier', note: 'Back the experiments' },
      { icon: 'paypal', name: 'PayPal', handle: 'paypal.me/rohitsainier', href: 'https://www.paypal.com/paypalme/rohitsainier', note: 'Pay an invoice' },
    ],
  },
];

/** The icons under the hero buttons. */
const find = (name: string) => linkGroups.flatMap((g) => g.items).find((l) => l.name === name)!;
export const dock: LinkItem[] = ['LinkedIn', 'GitHub', 'Instagram', 'YouTube', 'X', 'Medium'].map(find);

/* ——— what someone can hire me for ——— */
export const services = [
  {
    id: 'software',
    title: 'Software',
    line: 'Apps and tools that ship.',
    items: [
      'iPhone, iPad and Mac apps in Swift and SwiftUI',
      'Web apps and product sites',
      'Chrome extensions',
      'Desktop and command-line tools in Rust and Tauri',
    ],
    proof: 'Rebuilt a cart and checkout used by 10M+ people · 11 products live',
    cta: 'Start a software project',
  },
  {
    id: 'ai',
    title: 'AI',
    line: 'Models put to real work.',
    items: [
      'AI video: dubbing, lip sync, virtual presenters',
      'Agents and MCP servers that drive real software',
      'Pipelines that go from research to published',
      'Speech and vision that run on the device',
    ],
    proof: 'Principal AI Engineer · synthetic presenters on air for a national newsroom',
    cta: 'Start an AI project',
  },
  {
    id: 'media',
    title: 'Media',
    line: 'Content that travels.',
    items: [
      'Reels and Shorts, daily, in your brand’s look',
      'Motion graphics and explainers, animated in code',
      'One video dubbed into another language, same face',
      'A channel that researches, makes and posts by itself',
    ],
    proof: '', // filled from the live numbers on the page
    cta: 'Start a media project',
  },
] as const;

/* ——— Robot ——— */
export const pipeline = ['Topic', 'Research', 'Script', 'Voice', 'Motion', 'Sound', 'Post', 'Stats'] as const;
export const robotFacts = [
  { n: '11', l: 'visual styles, from news broadcast to hand-drawn' },
  { n: '26', l: 'transitions, never repeated inside one reel' },
  { n: '0', l: 'music licences: every track is generated for the reel' },
  { n: '4', l: 'sizes: 9:16, 4:5, 1:1 and 16:9 for YouTube' },
] as const;

/* ——— shipped products (the same list as rohitsainier.github.io/pages) ——— */
const pages = (slug: string) => `https://rohitsainier.github.io/pages/${slug}/`;
export const products = [
  { name: 'CreatorCut', line: 'One take becomes a 9:16 reel and a 16:9 video', kind: 'Mac · iPhone', tag: 'App Store', href: pages('creatorcut'), media: 'creatorcut-mac' },
  { name: 'Vista', line: 'A Mac browser that screen sharing cannot see', kind: 'Mac', tag: '$19.99', href: pages('vista') },
  { name: 'MechKeys', line: 'Mechanical keyboard sounds, 47 packs, no hardware', kind: 'Mac', tag: '$4.99', href: pages('mechkeys') },
  { name: 'InstaGrab', line: 'Archive a public Instagram profile in original quality', kind: 'Mac', tag: '$9', href: pages('instagrab') },
  { name: 'Inkling', line: 'Turn any quote into a typeset card, with on-device AI', kind: 'iPhone', tag: '$0.99', href: pages('inkling'), media: 'inkling' },
  { name: 'Flux Terminal', line: 'A GPU terminal that turns plain English into commands', kind: 'Rust · Tauri', tag: 'Open source', href: pages('flux-terminal') },
  { name: 'BharatLink', line: 'Peer-to-peer file sharing with no servers and no accounts', kind: 'Rust · CLI', tag: 'crates.io', href: pages('bharatlink'), media: 'bharatlink-cli' },
  { name: 'QuickKit', line: '25+ developer tools in the Mac menu bar', kind: 'Mac', tag: 'Free', href: pages('quickkit'), media: 'quickkit-menubar' },
  { name: 'LinkedComment', line: 'Drafts comments for high-reach posts, with your own model', kind: 'Chrome', tag: 'Free', href: pages('linkedcomment'), media: 'linkedcomment-flow' },
  { name: 'MD to Medium', line: 'Markdown in, rich text that pastes into Medium out', kind: 'Web', tag: 'Free', href: pages('mdtomedium') },
  { name: 'StyleSnap', line: 'Hover any element, copy its CSS as Tailwind or SCSS', kind: 'Chrome', tag: 'Free', href: pages('stylesnap'), media: 'stylesnap-inspect' },
] as const;

export const capabilities = [
  'iPhone & Mac apps', 'AI video', 'Reels at scale', 'Chrome extensions', 'Virtual presenters', 'Motion graphics',
  'MCP servers', 'Video dubbing', 'Rust & Tauri', 'Content pipelines', 'Lip sync', 'Product sites',
] as const;
