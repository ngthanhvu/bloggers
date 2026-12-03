import { Form, Link, usePage } from '@inertiajs/react';

import AppSidebar from '../../components/AppSidebar';
import Avatar from '../../components/Avatar';
import CategoryBadge from '../../components/CategoryBadge';
import { EyeIcon, PencilIcon, TrashIcon } from '../../components/Icons';
import { formatDate, formatViews, type Paginator, type Post } from '../../lib/format';

interface AuthUser {
    id: number;
    name: string;
    email: string;
}

interface Props {
    posts: Paginator<Post>;
}

export default function Posts({ posts }: Props) {
    const { auth } = usePage().props as unknown as { auth: { user: AuthUser | null } };
    const user = auth.user;

    return (
        <div className="flex h-screen overflow-hidden bg-zinc-50 text-zinc-900">
            <AppSidebar title="Khu vực viết" />

            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-center justify-between gap-3 border-b border-zinc-200/70 bg-white px-4 py-3 md:hidden">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                        <Avatar name={user?.name ?? '?'} size="sm" />
                        Bài viết của tôi
                    </span>
                    <Link href="/logout" method="post" as="button" className="text-sm text-zinc-500">
                        Đăng xuất
                    </Link>
                </div>

                <main className="flex-1 overflow-y-auto">
                    <div className="mx-auto w-full max-w-5xl px-6 py-10 sm:px-10">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">Bài viết của tôi</h1>
                                <p className="mt-1 text-sm text-zinc-500">
                                    {posts.total.toLocaleString('vi-VN')} bài viết · quản lý, sửa hoặc xóa
                                </p>
                            </div>

                            <Link
                                href="/posts/create"
                                className="rounded-full bg-gradient-to-b from-[#ff4d1f] to-[#e02900] px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-orange-500/25 transition hover:brightness-110 active:scale-[0.98]"
                            >
                                Viết bài mới
                            </Link>
                        </div>

                        <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200/70 bg-white shadow-sm">
                            {posts.data.length > 0 ? (
                                <ul className="divide-y divide-zinc-100">
                                    {posts.data.map((post) => (
                                        <li
                                            key={post.id}
                                            className="group flex flex-wrap items-center gap-4 px-6 py-4 transition hover:bg-zinc-50"
                                        >
                                            <div className="min-w-0 flex-1 basis-64">
                                                <Link
                                                    href={`/posts/${post.slug}`}
                                                    className="block truncate font-medium text-zinc-900 transition hover:text-[#F53003]"
                                                >
                                                    {post.title}
                                                </Link>
                                                <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                                                    <CategoryBadge category={post.category} />
                                                    <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                                                        <EyeIcon className="size-3.5" />
                                                        {formatViews(post.views)}
                                                    </span>
                                                    <span className="text-xs text-zinc-400">
                                                        {post.published_at
                                                            ? formatDate(post.published_at)
                                                            : 'Chưa xuất bản'}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="ml-auto flex items-center gap-2">
                                                {post.published_at ? (
                                                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                        Công khai
                                                    </span>
                                                ) : (
                                                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                                                        Nháp
                                                    </span>
                                                )}

                                                <Link
                                                    href={`/posts/${post.slug}/edit`}
                                                    className="rounded-full p-2.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
                                                    title="Chỉnh sửa"
                                                >
                                                    <PencilIcon className="size-4" />
                                                </Link>

                                                <Form action={`/posts/${post.slug}`} method="delete">
                                                    {({ processing }) => (
                                                        <button
                                                            type="submit"
                                                            disabled={processing}
                                                            className="rounded-full p-2.5 text-zinc-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                                                            title="Xóa bài"
                                                        >
                                                            <TrashIcon className="size-4" />
                                                        </button>
                                                    )}
                                                </Form>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="px-6 py-16 text-center">
                                    <p className="text-sm text-zinc-500">Bạn chưa viết bài nào.</p>
                                    <Link
                                        href="/posts/create"
                                        className="mt-3 inline-block text-sm font-medium text-[#F53003] hover:underline"
                                    >
                                        Viết bài đầu tiên →
                                    </Link>
                                </div>
                            )}
                        </div>

                        {posts.last_page > 1 && (
                            <nav className="mt-8 flex items-center justify-center gap-2 text-sm">
                                {posts.prev_page_url ? (
                                    <Link
                                        href={posts.prev_page_url}
                                        className="rounded-full border border-zinc-200 bg-white px-4 py-2 font-medium text-zinc-700 transition hover:border-zinc-300 hover:shadow-sm"
                                    >
                                        ← Trước
                                    </Link>
                                ) : (
                                    <span className="rounded-full border border-zinc-100 px-4 py-2 text-zinc-300">
                                        ← Trước
                                    </span>
                                )}

                                <span className="px-3 text-zinc-500">
                                    Trang {posts.current_page} / {posts.last_page}
                                </span>

                                {posts.next_page_url ? (
                                    <Link
                                        href={posts.next_page_url}
                                        className="rounded-full border border-zinc-200 bg-white px-4 py-2 font-medium text-zinc-700 transition hover:border-zinc-300 hover:shadow-sm"
                                    >
                                        Sau →
                                    </Link>
                                ) : (
                                    <span className="rounded-full border border-zinc-100 px-4 py-2 text-zinc-300">
                                        Sau →
                                    </span>
                                )}
                            </nav>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
