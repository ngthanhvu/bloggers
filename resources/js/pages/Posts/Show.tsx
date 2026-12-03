import { Form, Link } from '@inertiajs/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import Nav from '../../components/Nav';
import Avatar from '../../components/Avatar';
import CategoryBadge from '../../components/CategoryBadge';
import Footer from '../../components/Footer';
import { ArrowLeftIcon, ClockIcon, EyeIcon, PencilIcon, TrashIcon } from '../../components/Icons';
import { formatDate, formatViews, readingTime, MARKDOWN_PROSE, type Post } from '../../lib/format';

interface Props {
    post: Post;
    can_edit: boolean;
}

export default function Show({ post, can_edit }: Props) {
    return (
        <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900">
            <Nav />

            <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-16 pt-10">
                <Link
                    href="/posts"
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900"
                >
                    <ArrowLeftIcon className="size-4" />
                    Tất cả bài viết
                </Link>

                <article className="mt-6">
                    <div className="flex flex-wrap items-center gap-3">
                        <CategoryBadge category={post.category} />
                        {!post.published_at && (
                            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                                Nháp
                            </span>
                        )}
                        <span className="flex items-center gap-1.5 text-xs text-zinc-500">
                            <EyeIcon className="size-3.5" />
                            {formatViews(post.views)} lượt xem
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-zinc-500">
                            <ClockIcon className="size-3.5" />
                            {readingTime(post.body)} phút đọc
                        </span>
                    </div>

                    <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                        {post.title}
                    </h1>

                    <div className="mt-6 flex items-center gap-3">
                        <Avatar name={post.user.name} size="lg" />
                        <div>
                            <p className="text-sm font-semibold text-zinc-900">{post.user.name}</p>
                            <p className="text-xs text-zinc-500">
                                {post.published_at
                                    ? `Đăng ngày ${formatDate(post.published_at)}`
                                    : `Tạo ngày ${formatDate(post.created_at)}`}
                            </p>
                        </div>
                    </div>

                    {post.excerpt && (
                        <p className="mt-8 border-l-4 border-[#F53003]/70 pl-5 text-lg leading-relaxed text-zinc-600">
                            {post.excerpt}
                        </p>
                    )}

                    <div className={`${MARKDOWN_PROSE} mt-10`}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
                    </div>

                    {can_edit && (
                        <div className="mt-12 flex items-center gap-3 border-t border-zinc-200 pt-6">
                            <Link
                                href={`/posts/${post.slug}/edit`}
                                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
                            >
                                <PencilIcon className="size-4" />
                                Chỉnh sửa
                            </Link>

                            <Form action={`/posts/${post.slug}`} method="delete">
                                {({ processing }) => (
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                    >
                                        <TrashIcon className="size-4" />
                                        Xóa bài
                                    </button>
                                )}
                            </Form>
                        </div>
                    )}
                </article>
            </main>

            <Footer />
        </div>
    );
}
