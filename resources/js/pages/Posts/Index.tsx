import { Link } from '@inertiajs/react';

import Footer from '../../components/Footer';
import Nav from '../../components/Nav';
import PostCard from '../../components/PostCard';
import { SearchIcon } from '../../components/Icons';
import type { Paginator, Post } from '../../lib/format';

interface Props {
    posts: Paginator<Post>;
    filters: { search: string | null };
}

export default function Index({ posts, filters }: Props) {
    const [featured, ...rest] = posts.data;

    return (
        <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900">
            <Nav />

            <div className="border-b border-zinc-200/70 bg-gradient-to-b from-orange-50/80 to-transparent">
                <div className="mx-auto w-full max-w-6xl px-6 pb-10 pt-14">
                    <p className="text-sm font-medium text-[#F53003]">Kiến thức kỹ thuật</p>
                    <div className="mt-2 flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Bài viết</h1>
                            <p className="mt-2 text-sm text-zinc-500">
                                {posts.total} bài viết về Rust, Laravel, Frontend và DevOps
                            </p>
                        </div>

                        <form method="get" action="/posts" className="relative">
                            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
                            <input
                                name="search"
                                type="search"
                                placeholder="Tìm tiêu đề..."
                                defaultValue={filters.search ?? ''}
                                className="w-64 rounded-full border border-zinc-200 bg-white py-2 pl-10 pr-4 text-sm shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-[#F53003] focus:ring-2 focus:ring-orange-100"
                            />
                        </form>
                    </div>
                </div>
            </div>

            <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
                {featured ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <PostCard post={featured} featured className="md:col-span-2" />
                        {rest.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-16 text-center">
                        <p className="text-sm text-zinc-500">
                            {filters.search
                                ? `Không tìm thấy bài viết nào khớp với "${filters.search}".`
                                : 'Chưa có bài viết nào.'}
                        </p>
                    </div>
                )}

                {posts.last_page > 1 && (
                    <nav className="mt-10 flex items-center justify-center gap-2 text-sm">
                        {posts.prev_page_url ? (
                            <Link
                                href={posts.prev_page_url}
                                className="rounded-full border border-zinc-200 bg-white px-4 py-2 font-medium text-zinc-700 transition hover:border-zinc-300 hover:shadow-sm"
                            >
                                ← Trước
                            </Link>
                        ) : (
                            <span className="rounded-full border border-zinc-100 px-4 py-2 text-zinc-300">← Trước</span>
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
                            <span className="rounded-full border border-zinc-100 px-4 py-2 text-zinc-300">Sau →</span>
                        )}
                    </nav>
                )}
            </main>

            <Footer />
        </div>
    );
}
