import { Link, usePage } from '@inertiajs/react';

import AppSidebar from '../../components/AppSidebar';
import Avatar from '../../components/Avatar';
import CategoryBadge from '../../components/CategoryBadge';
import { CheckIcon, DocumentIcon, EyeIcon, PencilIcon } from '../../components/Icons';
import { formatDate, formatViews, type Post } from '../../lib/format';

interface AuthUser {
    id: number;
    name: string;
    email: string;
}

interface Props {
    posts_count: number;
    published_count: number;
    drafts_count: number;
    views_sum: number;
    recent_posts: Post[];
}

export default function Index({ posts_count, published_count, drafts_count, views_sum, recent_posts }: Props) {
    const { auth } = usePage().props as unknown as { auth: { user: AuthUser | null } };
    const user = auth.user;

    return (
        <div className="flex h-screen overflow-hidden bg-zinc-50 text-zinc-900">
            <AppSidebar title="Khu vực viết" />

            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-center justify-between gap-3 border-b border-zinc-200/70 bg-white px-4 py-3 md:hidden">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                        <Avatar name={user?.name ?? '?'} size="sm" />
                        Tổng quan
                    </span>
                    <Link href="/logout" method="post" as="button" className="text-sm text-zinc-500">
                        Đăng xuất
                    </Link>
                </div>

                <main className="flex-1 overflow-y-auto">
                    <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">Tổng quan</h1>
                                <p className="mt-1 text-sm text-zinc-500">
                                    Xin chào {user?.name} — đây là những gì đang diễn ra với bài viết của bạn.
                                </p>
                            </div>

                            <Link
                                href="/posts/create"
                                className="rounded-full bg-gradient-to-b from-[#ff4d1f] to-[#e02900] px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-orange-500/25 transition hover:brightness-110 active:scale-[0.98]"
                            >
                                Viết bài mới
                            </Link>
                        </div>

                        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            <StatCard
                                icon={<DocumentIcon className="size-5" />}
                                label="Tổng bài viết"
                                value={posts_count.toLocaleString('vi-VN')}
                                hint={`${published_count.toLocaleString('vi-VN')} đã xuất bản`}
                                tone="zinc"
                            />
                            <StatCard
                                icon={<CheckIcon className="size-5" />}
                                label="Đã xuất bản"
                                value={published_count.toLocaleString('vi-VN')}
                                hint="Đang công khai"
                                tone="emerald"
                            />
                            <StatCard
                                icon={<PencilIcon className="size-5" />}
                                label="Bản nháp"
                                value={drafts_count.toLocaleString('vi-VN')}
                                hint="Chỉ mình bạn thấy"
                                tone="amber"
                            />
                            <StatCard
                                icon={<EyeIcon className="size-5" />}
                                label="Tổng lượt xem"
                                value={formatViews(views_sum)}
                                hint="Trên mọi bài viết"
                                tone="orange"
                            />
                        </div>

                        <div className="mt-8 grid gap-6 lg:grid-cols-3">
                            <div className="lg:col-span-2">
                                <div className="overflow-hidden rounded-2xl border border-zinc-200/70 bg-white shadow-sm">
                                    <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-4">
                                        <h2 className="font-semibold">Bài viết gần đây</h2>
                                        <Link
                                            href="/dashboard/posts"
                                            className="text-sm font-medium text-[#F53003] hover:underline"
                                        >
                                            Quản lý tất cả →
                                        </Link>
                                    </div>

                                    {recent_posts.length > 0 ? (
                                        <ul className="divide-y divide-zinc-100">
                                            {recent_posts.map((post) => (
                                                <li key={post.id}>
                                                    <Link
                                                        href={`/posts/${post.slug}`}
                                                        className="group flex items-center gap-4 px-6 py-4 transition hover:bg-zinc-50"
                                                    >
                                                        <div className="min-w-0 flex-1">
                                                            <p className="truncate font-medium text-zinc-900 transition group-hover:text-[#F53003]">
                                                                {post.title}
                                                            </p>
                                                            <div className="mt-1.5 flex items-center gap-2.5">
                                                                <CategoryBadge category={post.category} />
                                                                <span className="text-xs text-zinc-400">
                                                                    {post.published_at
                                                                        ? formatDate(post.published_at)
                                                                        : 'Chưa xuất bản'}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <div className="hidden items-center gap-1.5 text-xs text-zinc-500 sm:flex">
                                                            <EyeIcon className="size-3.5" />
                                                            {formatViews(post.views)}
                                                        </div>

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
                                                            className="rounded-full p-2 text-zinc-400 opacity-0 transition hover:bg-zinc-100 hover:text-zinc-700 group-hover:opacity-100"
                                                            title="Chỉnh sửa"
                                                        >
                                                            <PencilIcon className="size-4" />
                                                        </Link>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <div className="px-6 py-14 text-center">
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
                            </div>

                            <div className="space-y-6">
                                <div className="rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm">
                                    <h2 className="font-semibold">Mẹo viết bài</h2>
                                    <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
                                        <li className="flex items-center gap-2">
                                            <code className="rounded-md bg-orange-50 px-1.5 py-0.5 text-[13px] text-orange-900">
                                                ## Tiêu đề
                                            </code>
                                            mục lớn
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <code className="rounded-md bg-orange-50 px-1.5 py-0.5 text-[13px] text-orange-900">
                                                **đậm**
                                            </code>
                                            ,
                                            <code className="rounded-md bg-orange-50 px-1.5 py-0.5 text-[13px] text-orange-900">
                                                *nghiêng*
                                            </code>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <code className="rounded-md bg-orange-50 px-1.5 py-0.5 text-[13px] text-orange-900">
                                                ```rust
                                            </code>
                                            code block
                                        </li>
                                    </ul>
                                </div>

                                <div className="rounded-2xl bg-gradient-to-br from-[#F53003] to-[#d42b02] p-6 text-white shadow-md shadow-orange-500/20">
                                    <h2 className="font-semibold">Sẵn sàng chia sẻ?</h2>
                                    <p className="mt-2 text-sm leading-relaxed text-orange-50/90">
                                        Bài viết đã xuất bản hiển thị công khai, được render SSR và index tốt cho SEO.
                                    </p>
                                    <Link
                                        href="/posts/create"
                                        className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#F53003] transition hover:bg-orange-50"
                                    >
                                        Viết ngay →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

function StatCard({
    icon,
    label,
    value,
    hint,
    tone = 'zinc',
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    hint: string;
    tone?: 'zinc' | 'emerald' | 'amber' | 'orange';
}) {
    const tones = {
        zinc: 'bg-zinc-100 text-zinc-600',
        emerald: 'bg-emerald-100 text-emerald-600',
        amber: 'bg-amber-100 text-amber-600',
        orange: 'bg-orange-100 text-[#F53003]',
    };

    return (
        <div className="rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center gap-4">
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
                    {icon}
                </span>
                <div>
                    <p className="text-2xl font-bold tracking-tight">{value}</p>
                    <p className="text-xs text-zinc-500">{label}</p>
                </div>
            </div>
            <p className="mt-4 border-t border-zinc-100 pt-3 text-xs text-zinc-400">{hint}</p>
        </div>
    );
}
