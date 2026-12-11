import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_POSTS, SITE } from '@/data/site';

interface InstagramGalleryProps {
  limit?: number;
}

export function InstagramGallery({ limit = 4 }: InstagramGalleryProps) {
  const posts = INSTAGRAM_POSTS.slice(0, limit);

  return (
    <div>
      <div className="post-grid">
        {posts.map((post) => (
          <a
            key={post.id}
            className="post-card"
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="post-card-media">
              <Image
                src={post.image}
                alt={post.alt}
                fill
                sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 25vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className="post-card-body">
              <span>{post.title}</span>
              <ArrowUpRight size={15} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
            </div>
          </a>
        ))}
      </div>

      <div style={{ marginTop: '24px' }}>
        <a
          className="btn light"
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore more on {SITE.instagramHandle} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
