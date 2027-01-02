// Every post, newest first. A new post is one entry here plus its text file: this list makes the page, the card on /kol,
// the search result, "Xem tiếp" and the link preview.
// Plain data only (no React, no import.meta), because vite.config.ts reads it too.

/** /kol itself: the tab title, and the preview when someone sends the link. */
export const kolPage = {
  title: 'An À Ha | Prompt, repo, game và app làm bằng AI',
  description: 'Mình giúp doanh nghiệp áp dụng AI và tối ưu quy trình làm việc. Làm được gì hay, mình chia sẻ lại hết: prompt, repo, game, app.',
  share: '/kol/page/share.jpg',
  portrait: '/kol/page/portrait.avif',
  /** For browsers from before 2022, which can't open the AVIF. */
  portraitOld: '/kol/page/portrait.webp',
};

/** A square cut from one of the post's own pictures, which are all 1200 wide. */
export type Crop = { src: string; x: number; y: number; size: number };

export type KolPost = {
  slug: string;
  series: 'game' | 'app';
  /** Short name for cards. */
  name: string;
  title: string;
  description: string;
  tone: string;
  /** Without one, the name is drawn as a cover. */
  cover?: string;
  focus?: string;
  /** Picture for link previews, 1200 × 630 JPG. Only needed when the cover isn't one. */
  share?: string;
  /** The markdown file. A post on another site has `href` instead. */
  text?: string;
  href?: string;
  /** It opens on the email screen, so the page waits on blue. */
  hasGift?: boolean;
  /** What the button on its card on /kol says. */
  action?: string;
  /** Pictures of the first screen, to fetch right away. Without this, the cover. */
  early?: string[];
  /** Before and after stacked in one picture. `x`, `width` and `height` cut both sides the same way. */
  compare?: { src: string; caption: string; x: number; width: number; height: number; afterY: number };
  /** Cuts of the post's pictures, one per prompt. The names match the "### 1. Name" headings. */
  cards?: Array<{ name: string; crop: Crop }>;
};

const race = '/kol/series/saigon-race';
const drive = '/kol/series/saigon-drive';
const real = '/kol/series/nhu-that';
const fast = '/kol/series/toi-uu';
const cut = (src: string, x: number, y: number, size: number): Crop => ({ src, x, y, size });

export const posts: KolPost[] = [
  {
    slug: 'toi-uu',
    series: 'game',
    name: 'Tối ưu',
    title: 'Tối ưu: 40 cách cho game chạy mượt trên máy yếu',
    description: 'Thả file vào Claude, gõ hai chữ, game của bạn nhẹ hơn. Kèm code phố Hội An và 7 bước mình đã làm.',
    tone: 'bg-kol-butter',
    cover: `${fast}/cover.jpg`,
    text: `${fast}/article.md`,
    hasGift: true,
    action: 'Lấy file và code game',
    early: [`${fast}/tren-het.webp`, `${fast}/tren-loc.webp`],
  },
  {
    slug: 'nhu-that',
    series: 'game',
    name: 'Nhìn như thật',
    title: 'Nhìn như thật: 100 prompt trong một file',
    description: 'Thả file vào Claude, gõ ba chữ, game của bạn tự nâng hình. Có hướng dẫn và game mẫu để thử.',
    tone: 'bg-kol-mint',
    cover: `${real}/cover.jpg`,
    text: `${real}/article.md`,
    hasGift: true,
    action: 'Lấy file và hướng dẫn',
    early: [`${real}/dua-xe-goc.webp`, `${real}/dua-xe-sau.webp`],
  },
  {
    slug: 'saigon-race',
    series: 'game',
    name: 'Sài Gòn Street GP',
    title: '10 prompt làm game đua xe đêm Sài Gòn',
    description: 'Đua thử ngay trên trình duyệt và lấy đúng 10 prompt mình đã dùng.',
    tone: 'bg-kol-pink',
    cover: `${race}/cover.jpg`,
    focus: '56% 50%',
    text: `${race}/article.md`,
    hasGift: true,
    action: 'Xem prompt và chơi thử',
    compare: { src: `${race}/truoc-sau.webp`, caption: 'Cùng một khúc cua, trước và sau 10 prompt.', x: 172, width: 900, height: 628, afterY: 637 },
    cards: [
      { name: 'Con phố', crop: cut(`${race}/cover.jpg`, 500, 0, 330) },
      { name: 'Chiếc xe', crop: cut(`${race}/ham.webp`, 430, 285, 385) },
      { name: 'Vật lý', crop: cut(`${race}/cover.jpg`, 330, 300, 320) },
      { name: 'Vật liệu', crop: cut(`${race}/truoc-sau.webp`, 570, 916, 330) },
      { name: 'Bóng đổ', crop: cut(`${race}/truoc-sau.webp`, 400, 790, 330) },
      { name: 'Ánh sáng dội', crop: cut(`${race}/ham.webp`, 545, 0, 370) },
      { name: 'Phản chiếu', crop: cut(`${race}/cover.jpg`, 150, 105, 265) },
      { name: 'Khói', crop: cut(`${race}/truoc-sau.webp`, 60, 866, 330) },
      { name: 'Máy quay', crop: cut(`${race}/truoc-sau.webp`, 880, 720, 320) },
      { name: 'Âm thanh', crop: cut(`${race}/ham.webp`, 430, 440, 225) },
    ],
  },
  {
    slug: 'saigon-drive',
    series: 'game',
    name: 'Saigon Drive',
    title: '12 prompt biến game đồ chơi thành Sài Gòn thật',
    description: 'Lái thử game taxi Sài Gòn ngay trên trình duyệt và lấy 12 prompt mình đã dùng.',
    tone: 'bg-kol-butter',
    cover: `${drive}/cover.jpg`,
    focus: '28% 50%',
    text: `${drive}/article.md`,
    hasGift: true,
    action: 'Xem prompt và chơi thử',
    compare: { src: `${drive}/truoc-sau.webp`, caption: 'Cùng một con đường, trước và sau 12 prompt.', x: 150, width: 1000, height: 750, afterY: 750 },
    cards: [
      { name: 'Procedural noise', crop: cut(`${drive}/pho-co.webp`, 150, 0, 260) },
      { name: 'Normal maps', crop: cut(`${drive}/pho-co.webp`, 780, 490, 255) },
      { name: 'Roughness map', crop: cut(`${drive}/cover.jpg`, 640, 370, 255) },
      { name: 'Ambient occlusion', crop: cut(`${drive}/truoc-sau.webp`, 840, 1000, 340) },
      { name: 'HDRI sky', crop: cut(`${drive}/truoc-sau.webp`, 330, 752, 340) },
      { name: 'Soft shadows', crop: cut(`${drive}/pho-co.webp`, 330, 340, 240) },
      { name: 'Planar reflection', crop: cut(`${drive}/cover.jpg`, 130, 300, 310) },
      { name: 'Subsurface scattering', crop: cut(`${drive}/truoc-sau.webp`, 690, 775, 250) },
      { name: 'Particles', crop: cut(`${drive}/truoc-sau.webp`, 465, 1265, 220) },
      { name: 'Volumetric light', crop: cut(`${drive}/cover.jpg`, 640, 10, 330) },
      { name: 'Motion blur', crop: cut(`${drive}/truoc-sau.webp`, 200, 1140, 250) },
      { name: 'Color grade', crop: cut(`${drive}/pho-co.webp`, 560, 70, 270) },
    ],
  },
  {
    slug: 'gpu-32gb',
    series: 'app',
    name: 'Ep3: Một GPU 32GB có đủ chạy AI cho cả team?',
    title: 'Một GPU 32GB có đủ chạy AI cho cả team?',
    description: 'Benchmark Gemma 4 trên Radeon AI PRO R9700 với tối đa 10 phiên sử dụng đồng thời.',
    tone: 'bg-kol-sky',
    cover: '/kol/page/gpu-team.webp',
    focus: '0% 0%',
    href: 'https://techieslab.app/blog/mot-gpu-32gb-co-du-chay-ai-cho-ca-team',
  },
  {
    slug: 'fotocaja',
    series: 'app',
    name: 'Ep2: Fotocaja',
    title: 'Ep2: Fotocaja',
    description: 'App chỉnh sửa ảnh 2D miễn phí, không cần đăng nhập, không thu thập dữ liệu cá nhân.',
    tone: 'bg-kol-mint',
    cover: '/kol/series/fotocaja/cover.webp',
    focus: '0% 0%',
    share: '/kol/series/fotocaja/share.jpg',
    text: '/kol/series/fotocaja/article.md',
  },
  {
    slug: 'remotion',
    series: 'app',
    name: 'Ep1: Remotion',
    title: 'Hướng dẫn setup và tạo video bằng Remotion với AI',
    description: 'Tạo video bằng React, phù hợp để demo automation và creative coding.',
    tone: 'bg-kol-lilac',
    cover: '/kol/series/remotion/cover.webp',
    share: '/kol/series/remotion/share.jpg',
    text: '/kol/series/remotion.md',
  },
];

export const postHref = (post: KolPost) => post.href ?? `/kol/series/${post.slug}/`;
