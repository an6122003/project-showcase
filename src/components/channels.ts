import type { ComponentType } from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { TikTokIcon } from './PixelIcons';

type Channel = {
  platform: string;
  account: string;
  followers: number;
  highlight: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

/**
 * Read from the public profiles on this day. Largest first: the pages draw them in this order.
 * The home page and the media kit both read this file. The proposal keeps its own copy (an6122003/kol-proposal, app/data.ts).
 */
export const channelsReadOn = '2027-01-02';

export const channels: Channel[] = [
  { platform: 'TikTok', account: '@anndaynee', followers: 4969, highlight: '66.800 lượt thích', href: 'https://www.tiktok.com/@anndaynee', icon: TikTokIcon },
  { platform: 'YouTube', account: '@anndaynee', followers: 4290, highlight: '89 video', href: 'https://www.youtube.com/@anndaynee', icon: Youtube },
  { platform: 'Facebook Page', account: 'An À Ha', followers: 2146, highlight: 'Trang chính', href: 'https://www.facebook.com/people/An-%C3%80-Ha/61590387304904/', icon: Facebook },
  { platform: 'Instagram', account: '@anndaynee', followers: 1959, highlight: '80 bài đăng', href: 'https://www.instagram.com/anndaynee/', icon: Instagram },
  { platform: 'Facebook', account: 'anmamxanhbaby', followers: 1141, highlight: 'Personal brand', href: 'https://www.facebook.com/anmamxanhbaby/', icon: Facebook },
];

export const totalFollowers = channels.reduce((sum, channel) => sum + channel.followers, 0);
