import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogPostSummary } from '../types';

/**
 * One post in the grid: photo, topic and date, title, excerpt, then the author and "Read more".
 * White on the paper. Hover zooms the photo and turns the arrow red; the text never moves.
 */
export function PostCard({ post, priority }: { post: BlogPostSummary; priority?: boolean }) {
  const topic = post.topics[0]?.title;

  return (
    <Link
      href={post.href}
      className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-dn-ink/10 bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-dn-ink">
        {post.image ? (
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            priority={priority}
            sizes="(min-width: 1440px) 410px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, calc(100vw - 40px)"
            className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : (
          // No photo: the site's red glow on ink, so the grid keeps its rhythm.
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_110%,rgba(237,34,38,0.45),transparent_60%)]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-dn-mono text-[11px] tracking-[0.06em] text-dn-ink/45 uppercase">
          {topic && <span className="text-dn-red">{topic}</span>}
          {topic && post.dateLabel && <span aria-hidden className="size-[3px] rounded-full bg-current opacity-60" />}
          {post.dateLabel && <time dateTime={post.publishedAt ?? undefined}>{post.dateLabel}</time>}
        </p>

        <h3 className="mt-3 line-clamp-2 font-dn-display text-[20px] leading-[1.22] font-semibold tracking-[-0.015em] text-dn-ink">
          {post.title}
        </h3>

        {post.excerpt && <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-dn-ink/60">{post.excerpt}</p>}

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="truncate text-[13px] text-dn-ink/45">
            {post.author ?? (post.readTime ? `${post.readTime} min read` : '')}
          </span>
          <span className="inline-flex shrink-0 items-center gap-2.5 text-[14px] font-medium text-dn-ink">
            Read more
            <span className="grid size-8 place-items-center rounded-full bg-dn-ink/5 text-dn-ink transition-colors duration-300 group-hover:bg-dn-red group-hover:text-white">
              <ArrowRight className="size-3.5" aria-hidden />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
