import type { ComponentType } from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { TikTokIcon } from '../PixelIcons';

type Icon = ComponentType<{ className?: string }>;

export function resolveAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

export const kolProfile = {
  name: 'An À Ha',
  slogan: 'Tech content that feels human.',
  statement: 'Mình giúp doanh nghiệp áp dụng AI và tối ưu quy trình làm việc.',
  sharing: 'Làm được gì hay, mình chia sẻ lại hết: prompt, repo, game, app. Bạn lấy về dùng luôn.',
  tagline: 'Content creator về công nghệ, AI và hành trình build sản phẩm',
  bio: 'Mình kể chuyện công nghệ theo cách dễ hiểu hơn: tool này dùng để làm gì, nó giúp cuộc sống hoặc công việc ra sao, và người trẻ có thể học gì từ AI, productivity, creator tools.',
  email: 'annnguyen612@gmail.com',
};

export const socials: Array<{ label: string; handle: string; href: string; icon: Icon; tone: string }> = [
  { label: 'TikTok', handle: '@anndaynee', href: 'https://www.tiktok.com/@anndaynee', icon: TikTokIcon, tone: 'bg-kol-pink' },
  { label: 'Instagram', handle: '@anndaynee', href: 'https://www.instagram.com/anndaynee/', icon: Instagram, tone: 'bg-kol-lilac' },
  { label: 'YouTube', handle: '@anndaynee', href: 'https://www.youtube.com/@anndaynee', icon: Youtube, tone: 'bg-kol-butter' },
  { label: 'Facebook Page', handle: 'An À Ha', href: 'https://www.facebook.com/people/An-%C3%80-Ha/61590387304904/', icon: Facebook, tone: 'bg-kol-mint' },
];

export const featuredLinks = {
  antibot: {
    title: 'Antibot',
    description: 'Agentic Discord community manager, pre-launch',
    href: 'https://antibot.techieslab.app/',
    image: '/kol/page/antibot.webp',
  },
  techiesLab: {
    title: 'Techies Lab',
    description: 'Khám phá các sản phẩm và thử nghiệm công nghệ từ Techies Lab.',
    href: 'https://techieslab.app/',
    image: '/kol/page/techies-lab.webp',
  },
  heyTechiee: {
    title: 'Tham gia cộng đồng công nghệ Hey Techiee',
    description: 'Kết nối, chia sẻ và trò chuyện cùng cộng đồng yêu công nghệ trên Discord.',
    href: 'https://discord.gg/EbZRxkYu5U',
    image: '/kol/featured-links/hey-techiee/cover.webp',
  },
};

export const work = {
  title: 'Đưa AI vào việc thật',
  intro: 'Mình là An, kỹ sư phần mềm chuyển sang làm sản phẩm. Mình giúp doanh nghiệp áp dụng AI bắt đầu từ việc đang tốn thời gian nhất, không bắt đầu từ công cụ.',
  services: [
    {
      name: 'Áp dụng AI',
      text: 'Mình xem công việc hằng ngày của team bạn, tìm chỗ đáng dùng AI, làm thử một bản nhỏ rồi chỉ mọi người dùng.',
      tone: 'bg-kol-butter',
      art: 'plug',
      example: { name: 'Một GPU 32GB có đủ chạy AI cho cả team?', text: 'Bài test của mình với tối đa 10 người dùng cùng lúc.', href: 'https://techieslab.app/blog/mot-gpu-32gb-co-du-chay-ai-cho-ca-team', image: '/kol/page/gpu-team.webp', focus: '0% 0%' },
    },
    {
      name: 'Tối ưu quy trình',
      text: 'Việc lặp lại mỗi ngày thì để máy làm: nhập liệu, duyệt giấy tờ, báo cáo, lên bài. Người chỉ kiểm tra bước cuối.',
      tone: 'bg-kol-pink',
      art: 'machine',
      example: { name: 'RetroLab', text: 'Trang tin công nghệ mình làm: tự động 99%, ra bài trong 2 phút.', href: 'https://portfolio.retrolab.com.vn/', image: '/kol/page/retrolab.webp', focus: '0% 0%' },
    },
    {
      name: 'Làm sản phẩm AI',
      text: 'Chatbot, trợ lý, công cụ nội bộ: từ ý tưởng tới bản chạy được.',
      tone: 'bg-kol-mint',
      art: 'crane',
      example: { name: 'Antibot', text: 'Trợ lý AI giữ cho server Discord luôn có chuyện để nói. Sắp ra mắt.', href: 'https://antibot.techieslab.app/', image: '/kol/page/antibot-page.webp', focus: '100% 40%' },
    },
  ],
  awards: [
    { place: 'Quán quân Việt Nam', name: 'Microsoft APAC AI for Accessibility Hackathon 2023' },
    { place: 'Quán quân khu vực', name: 'Accessibility Design Competition 2023 (APAC)' },
    { place: 'Quán quân toàn quốc', name: 'RMIT Business Analytics Competition' },
  ],
  contact: {
    title: 'Việc nào đang tốn thời gian của bạn?',
    text: 'Kể mình nghe qua email. Mình xem AI lo được phần nào.',
  },
};

/** Read from the public profiles on 2027-01-02. Largest first: the page draws them in this order. */
export const channels: Array<{ platform: string; account: string; followers: number; highlight: string; icon: Icon }> = [
  { platform: 'TikTok', account: '@anndaynee', followers: 4959, highlight: '66.700 lượt thích', icon: TikTokIcon },
  { platform: 'YouTube', account: '@anndaynee', followers: 4260, highlight: '89 video', icon: Youtube },
  { platform: 'Facebook Page', account: 'An À Ha', followers: 2123, highlight: 'Trang chính', icon: Facebook },
  { platform: 'Instagram', account: '@anndaynee', followers: 1952, highlight: '80 bài đăng', icon: Instagram },
  { platform: 'Facebook', account: 'anmamxanhbaby', followers: 1141, highlight: 'Personal brand', icon: Facebook },
];

export const creatorProof = [
  {
    label: 'Góc nội dung',
    value: 'Tech dễ hiểu, có tính ứng dụng',
    detail: 'Tập trung vào AI tools, productivity, trải nghiệm sản phẩm và cách người trẻ dùng công nghệ trong đời sống.',
  },
  {
    label: 'Phong cách kể chuyện',
    value: 'Gần gũi, nhanh, có insight',
    detail: 'Không chỉ giới thiệu tính năng, mà giải thích vì sao người xem nên quan tâm và dùng thử.',
  },
  {
    label: 'Phù hợp hợp tác',
    value: 'Tech, AI, app, lifestyle số',
    detail: 'Phù hợp với brand cần video ngắn, demo sản phẩm, creator review, hoặc câu chuyện launch dễ tiếp cận.',
  },
];

export const collaborationPackages = [
  {
    name: 'Video ngắn kể chuyện sản phẩm',
    description: 'TikTok, Reels hoặc YouTube Shorts xoay quanh pain point, use case hoặc điểm thú vị của sản phẩm.',
    price: 'Open for collaboration',
  },
  {
    name: 'Creator review / trải nghiệm thật',
    description: 'Nội dung review theo hướng người dùng: thử, cảm nhận, giải thích điểm hay và điểm phù hợp.',
    price: 'Quote theo brief',
  },
  {
    name: 'Chuỗi nội dung launch',
    description: 'Series ngắn để tạo nhận biết trước, trong và sau launch cho sản phẩm hoặc chiến dịch.',
    price: 'Theo chiến dịch',
  },
];
