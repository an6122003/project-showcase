import React, { useEffect, useRef } from 'react';
import { Container } from './ui';
import { Play, Youtube, ExternalLink, Linkedin, Facebook } from 'lucide-react';
import { channels, channelsReadOn, totalFollowers } from './channels';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5v3a3 3 0 0 1-3-3v8a4 4 0 0 1-2-3.46" />
  </svg>
);

const SocialWrapper = ({ 
  platform, 
  icon: Icon, 
  iconColor,
  headerBg,
  children 
}: { 
  platform: string, 
  icon: any, 
  iconColor: string,
  headerBg: string,
  children: React.ReactNode 
}) => (
  <div className="bg-white border-2 border-black rounded-xl shadow-[4px_4px_0_0_#000] overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000]">
    {/* Neo-brutalist browser header */}
    <div className={`${headerBg} border-b-2 border-black px-4 py-3 flex items-center justify-between`}>
      <div className="flex items-center gap-2">
        <Icon className={`w-5 h-5 ${iconColor}`} />
        <span className="font-bold text-xs uppercase tracking-wider text-black">{platform}</span>
      </div>
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full border border-black bg-white"></div>
        <div className="w-2.5 h-2.5 rounded-full border border-black bg-white"></div>
        <div className="w-2.5 h-2.5 rounded-full border border-black bg-white"></div>
      </div>
    </div>
    {/* Embed container */}
    <div className="bg-white w-full h-[400px] md:h-[450px] overflow-y-auto overflow-x-hidden relative flex items-start justify-center">
      {children}
    </div>
  </div>
);

const LinkedInEmbed = () => (
  <div className="h-full transition-all duration-500 hover:-translate-y-2 hover:-rotate-1 hover:shadow-[0_0_30px_rgba(37,99,235,0.3)] rounded-xl">
    <SocialWrapper platform="LinkedIn" icon={Linkedin} iconColor="text-blue-600" headerBg="bg-blue-50">
      <iframe
        src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7280402427013382144"
        width="100%"
        height="100%"
        className="absolute inset-0 w-full h-full"
        frameBorder="0"
        allowFullScreen
        title="LinkedIn Post"
      />
    </SocialWrapper>
  </div>
);

const FacebookEmbed = () => {
  const encodedHref = encodeURIComponent('https://www.facebook.com/photo?fbid=3339865516197652&set=a.364455427072024');
  return (
    <div className="h-full lg:translate-y-8 transition-all duration-500 hover:-translate-y-2 hover:rotate-1 hover:shadow-[0_0_30px_rgba(79,70,229,0.3)] rounded-xl">
      <SocialWrapper platform="Facebook" icon={Facebook} iconColor="text-indigo-600" headerBg="bg-indigo-50">
        <iframe
          src={`https://www.facebook.com/plugins/post.php?href=${encodedHref}&show_text=true&width=350`}
          width="100%"
          height="100%"
          className="absolute inset-0 w-full h-full"
          frameBorder="0"
          scrolling="no"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          title="Facebook Post"
        />
      </SocialWrapper>
    </div>
  );
};

const TikTokEmbed = () => (
  <div className="h-full transition-all duration-500 hover:-translate-y-2 hover:-rotate-1 hover:shadow-[0_0_30px_rgba(219,39,119,0.3)] rounded-xl">
    <SocialWrapper platform="TikTok" icon={TikTokIcon} iconColor="text-pink-600" headerBg="bg-pink-50">
      <iframe
        src="https://www.tiktok.com/embed/v2/7624782196674399495"
        width="100%"
        height="100%"
        className="absolute inset-0 w-full h-full"
        frameBorder="0"
        allowFullScreen
        scrolling="no"
        title="TikTok Post"
      />
    </SocialWrapper>
  </div>
);

const YouTubeEmbed = () => (
  <div className="h-full lg:translate-y-8 transition-all duration-500 hover:-translate-y-2 hover:rotate-1 hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] rounded-xl">
    <SocialWrapper platform="YouTube" icon={Youtube} iconColor="text-red-600" headerBg="bg-red-50">
      <iframe
        src="https://www.youtube.com/embed/253pLcwnCeQ"
        width="100%"
        height="100%"
        className="absolute inset-0 w-full h-full"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        title="YouTube Short"
      />
    </SocialWrapper>
  </div>
);

const channelColors: Record<string, string> = {
  TikTok: 'text-pink-600',
  YouTube: 'text-red-600',
  Instagram: 'text-fuchsia-600',
  Facebook: 'text-indigo-600',
  'Facebook Page': 'text-indigo-600',
};

/** What the channels add up to, then each one as a link: a list on phones, one row on wide screens. */
const Followers = () => (
  <div className="mb-12 overflow-hidden rounded-xl border-2 border-black bg-white shadow-[4px_4px_0_0_#000] sm:grid sm:grid-cols-[2fr_3fr] lg:mb-20 lg:grid-cols-[13rem_1fr] xl:grid-cols-[17rem_1fr]">
    <div className="flex flex-col justify-between gap-5 border-b-2 border-black bg-yellow-100 p-5 sm:border-b-0 sm:border-r-2 xl:p-6">
      <div>
        <p className="text-5xl font-bold leading-none tracking-tight xl:text-6xl">{totalFollowers.toLocaleString('en-US')}</p>
        <p className="mt-3 font-bold leading-snug">followers across {channels.length} channels</p>
      </div>
      <p className="text-sm text-gray-700">
        As of <time dateTime={channelsReadOn}>{new Date(channelsReadOn).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })}</time>
      </p>
    </div>
    <ul className="divide-y-2 divide-black lg:grid lg:grid-cols-5 lg:divide-x-2 lg:divide-y-0">
      {channels.map(({ platform, account, followers, href, icon: Icon }) => (
        <li key={platform}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="group flex h-full items-center gap-4 px-5 py-4 outline-none transition-colors hover:bg-gray-100 focus-visible:bg-gray-100 focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-black lg:flex-col lg:items-start lg:px-4 lg:py-5 xl:px-5 xl:py-6">
            <Icon className={`h-6 w-6 shrink-0 ${channelColors[platform]}`} />
            <span className="min-w-0 lg:order-3">
              <span className="block whitespace-nowrap font-bold leading-tight group-hover:underline underline-offset-4 decoration-2 lg:text-[0.925rem] xl:text-base">{platform}</span>
              <span className="mt-1 block truncate text-sm text-brand-subtext">{account}</span>
            </span>
            <span className="ml-auto text-2xl font-bold leading-none tracking-tight lg:order-2 lg:ml-0 lg:mt-auto xl:text-3xl">
              {followers.toLocaleString('en-US')}
              <span className="sr-only"> followers</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export function ContentSection() {
  return (
    <section className="py-24 bg-brand-bg border-y-2 border-brand-border" id="social">
      <Container>
        <div className="mb-10 lg:mb-12">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 group cursor-default leading-tight">
            <span className="block text-black transition-all duration-300 group-hover:text-gray-800">Building by day.</span>
            <span className="block text-gray-400 transition-all duration-500 group-hover:text-purple-600 group-hover:italic group-hover:drop-shadow-[0_0_12px_rgba(147,53,253,0.4)]">
              Breaking it down by night.
            </span>
          </h2>
          
          <p className="text-brand-subtext max-w-2xl text-lg">Most of my time is spent as an engineer and PM building products that scale. But I've always been obsessed with the story behind the tech. I use these platforms to share my experiences and deep dive into everything from AI updates to hardware. This is basically my personal log of what I'm learning and building.</p>
        </div>
        
        <Followers />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8">
          <LinkedInEmbed />
          <FacebookEmbed />
          <TikTokEmbed />
          <YouTubeEmbed />
        </div>
      </Container>
    </section>
  );
}
