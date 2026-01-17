'use client';

import { ExternalLink, MessageSquare, ThumbsUp, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Post } from '@/app/actions/reddit';

interface NewsCardProps {
  post: Post;
}

export function NewsCard({ post }: NewsCardProps) {
  const hasThumbnail = post.thumbnail && post.thumbnail.startsWith('http');
  const date = new Date(post.created_utc * 1000).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="group relative flex flex-col bg-card text-card-foreground rounded-2xl border border-white/5 shadow-lg overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-primary/10 hover:border-primary/20">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <Link href={post.permalink} target="_blank" className="flex flex-col h-full z-10">
        <div className="p-5 flex-1 flex flex-col gap-3">
          {/* Header: Author & Flair */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span>u/{post.author}</span>
              <span className="w-1 h-1 rounded-full bg-slate-600" />
              <span>{date}</span>
            </div>
            {post.flair && (
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20"
              >
                {post.flair}
              </span>
            )}
          </div>

          {/* Content: Title & Preview */}
          <h3 className="font-semibold text-lg leading-snug tracking-tight group-hover:text-primary transition-colors line-clamp-3 mb-1">
            {post.title}
          </h3>
          
          {post.preview_text && (
            <p className="text-sm text-slate-400 line-clamp-4 leading-relaxed">
              {post.preview_text}
            </p>
          )}


          {/* Thumbnail (if exists and valid) */}
          {hasThumbnail && (
            <div className="mt-2 relative w-full h-40 rounded-xl overflow-hidden bg-slate-900/50">
              <Image
                src={post.thumbnail!}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized // Reddit thumbnails might be external, handling domains is annoying in next.config for dynamic lists, simple mvp use unoptimized or just add domain if known. Reddit creates standard domains.
              />
            </div>
          )}
        </div>

        {/* Footer: Stats & Actions */}
        <div className="mt-auto px-5 py-4 border-t border-white/5 bg-slate-900/20 flex items-center justify-between text-sm text-muted-foreground group-hover:text-slate-300 transition-colors">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <ThumbsUp className="w-4 h-4" />
              <span className="font-medium">{post.upvotes}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" />
              <span className="font-medium">{post.comments}</span>
            </div>
          </div>
          
          {post.url && !post.url.includes(post.permalink) && ( // If external link
             <div className="flex items-center gap-1.5 text-primary text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 transition-transform">
               <span>Open Link</span>
               <ExternalLink className="w-3.5 h-3.5" />
             </div>
          )}
        </div>
      </Link>
    </div>
  );
}
