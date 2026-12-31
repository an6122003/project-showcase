import React from 'react';
import { resolveAsset } from './data';
import { DrawnCover } from './motion';
import type { KolPost } from './posts';

/** The post's picture, or its name drawn as one. It fills its box and zooms when a parent `group` is hovered. */
export function PostCover({ post, eager = false }: { post: KolPost; eager?: boolean }) {
  if (!post.cover) return <DrawnCover name={post.name.replace(/^Ep\d+: /, '')} />;
  return (
    <img
      src={resolveAsset(post.cover)}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      className="size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
      style={{ objectPosition: post.focus }}
    />
  );
}
