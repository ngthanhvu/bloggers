import { Link } from '@inertiajs/react';

import { formatDate, formatViews, readingTime, type Post } from '../lib/format';
import Avatar from './Avatar';
import CategoryBadge from './CategoryBadge';
import { ClockIcon, EyeIcon } from './Icons';

interface Props {
    post: Post;
    featured?: boolean;
    className?: string;
}

export default function PostCard({ post, featured = false, className = '' }: Props) {
    return (
        <Link
            href={`/posts/${post.slug}`}
            className={`group flex flex-col rounded-2xl border border-zinc-200/70 bg-white p-6 transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-200/60 ${featured ? 'sm:p-8' : ''} ${className}`}
        >
            <div className="flex items-center gap-3">
                <CategoryBadge category={post.category} />
                {!post.published_at && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                        Nháp
                    </span>
                )}
                <span className="ml-auto text-xs text-zinc-400">{formatDate(post.created_at)}</span>
            </div>

            <h2
                className={`mt-4 font-semibold text-zinc-900 transition group-hover:text-[#F53003] ${featured ? 'text-2xl leading-snug' : 'line-clamp-2 text-lg leading-snug'}`}
            >
                {post.title}
            </h2>

            {post.excerpt && (
                <p className={`mt-2.5 text-sm leading-relaxed text-zinc-600 ${featured ? '' : 'line-clamp-3'}`}>
                    {post.excerpt}
                </p>
            )}

            <div aria-hidden className="grow min-h-6" />

            <div className="flex items-center gap-2.5 border-t border-zinc-100 pt-5 text-xs text-zinc-500">
                <Avatar name={post.user.name} size="sm" />
                <span className="font-medium text-zinc-700">{post.user.name}</span>
                <span className="ml-auto flex items-center gap-3">
                    <span className="flex items-center gap-1">
                        <EyeIcon className="size-3.5" />
                        {formatViews(post.views)}
                    </span>
                    <span className="flex items-center gap-1">
                        <ClockIcon className="size-3.5" />
                        {readingTime(post.body)} phút
                    </span>
                </span>
            </div>
        </Link>
    );
}
