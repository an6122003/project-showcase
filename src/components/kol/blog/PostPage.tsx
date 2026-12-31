import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Loader } from 'lucide-react';
import { Art } from '../Art';
import { kolProfile } from '../data';
import { PostCover } from '../PostCover';
import { postHref, posts } from '../posts';
import { SearchField } from '../search/Search';
import { Shell, SiteNav } from '../Shell';
import { GiftProvider } from './gift';
import { GiftPost } from './GiftPost';
import { loadText, parseArticle, type Article, type GateBlock } from './post';
import { ReadPost } from './ReadPost';

/** Shown for an address with no post, and when a post's text can't load. */
function Lost({ title, text }: { title: string; text: string }) {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-[82rem] px-5 pb-20 pt-28 lg:px-12 lg:pt-40">
        <div className="flex flex-col-reverse gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[36rem]">
            <h1 className="text-balance text-[clamp(2.4rem,10vw,3.75rem)] font-black leading-[1] tracking-[-0.045em] [font-stretch:104%]">{title}</h1>
            <p className="mt-4 text-[1.15rem] leading-relaxed text-kol-ink/85">{text}</p>
            <SearchField label="Tìm bài viết" className="mt-7 !bg-kol-mist" />
          </div>
          <Art name="drawer" className="w-48 lg:w-80" />
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {posts.slice(0, 6).map(post => (
            <li key={post.slug}>
              <a href={postHref(post)} className={`group flex h-full flex-col rounded-[1.6rem] p-2 outline-none focus-visible:ring-4 focus-visible:ring-kol-blue ${post.tone}`}>
                <span className="block aspect-[4/3] overflow-hidden rounded-[1.2rem]"><PostCover post={post} /></span>
                <span className="p-2.5 text-[1.02rem] font-extrabold leading-tight tracking-[-0.02em]">{post.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

function findGate(article: Article) {
  for (const section of article.sections) {
    const gate = section.blocks.find((block): block is GateBlock => block.kind === 'gate');
    if (gate) return { section, gate };
  }
  return null;
}

export function PostPage({ slug }: { slug: string }) {
  const post = posts.find(item => item.slug === slug && item.text);
  const [text, setText] = useState<string>();
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    if (!post?.text) return;
    loadText(post.text).then(setText, () => setHasFailed(true));
  }, [post]);

  const article = useMemo(() => (text === undefined ? null : parseArticle(text)), [text]);
  const opening = useMemo(() => article && findGate(article), [article]);

  useEffect(() => {
    if (post) document.title = `${post.title} | ${kolProfile.name}`;
  }, [post]);

  // The text arrives after the page, so a link to a spot in it has to be followed by hand.
  useLayoutEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (article && id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, [article]);

  if (!post) return <Shell><Lost title="Không có bài này." text="Có thể link bị thiếu chữ, hoặc bài đã đổi chỗ. Bạn tìm thử nha." /></Shell>;
  if (hasFailed) return <Shell><Lost title="Chưa tải được bài viết." text="Bạn kiểm tra mạng rồi tải lại trang nha." /></Shell>;
  if (!article) {
    // Posts with a gift open on blue, so wait on blue too.
    return <div className={`flex min-h-screen items-center justify-center ${post.hasGift ? 'bg-kol-blue text-white' : 'bg-white text-kol-blue'}`}><Loader aria-label="Đang tải" className="size-7 animate-spin" /></div>;
  }
  return (
    <Shell>
      {opening ? <GiftProvider post={opening.gate.post}><GiftPost article={article} post={post} {...opening} /></GiftProvider> : <ReadPost article={article} post={post} />}
    </Shell>
  );
}
