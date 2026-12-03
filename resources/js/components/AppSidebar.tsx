import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import Avatar from './Avatar';
import { DocumentIcon, HomeIcon, LogoutIcon, PencilIcon } from './Icons';

interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export default function AppSidebar({ title = 'Khu vực viết' }: { title?: string }) {
    const page = usePage();
    const { auth } = page.props as unknown as { auth: { user: AuthUser | null } };
    const user = auth.user;
    const url = page.url;

    return (
        <aside className="hidden w-72 shrink-0 flex-col border-r border-zinc-200/70 bg-white md:flex">
            <div className="flex items-center gap-2.5 border-b border-zinc-100 px-5 py-4">
                <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#F53003] to-[#ff7a3d] text-xs font-bold text-white shadow-sm shadow-orange-500/25">
                    L
                </span>
                <span className="leading-tight">
                    <span className="block text-sm font-semibold text-zinc-900">
                        Laravel<span className="text-[#F53003]">·Rust</span>
                    </span>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.15em] text-zinc-400">
                        {title}
                    </span>
                </span>
            </div>

            <nav className="space-y-1 px-3 py-4">
                <SidebarLink href="/dashboard" active={url === '/dashboard'} icon={<HomeIcon />}>
                    Tổng quan
                </SidebarLink>
                <SidebarLink
                    href="/dashboard/posts"
                    active={url.startsWith('/dashboard/posts')}
                    icon={<DocumentIcon />}
                >
                    Bài viết của tôi
                </SidebarLink>
                <SidebarLink href="/posts/create" active={url.startsWith('/posts/create')} icon={<PencilIcon />}>
                    Viết bài mới
                </SidebarLink>
            </nav>

            <div className="px-5 pb-3 pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Công khai</h3>
                <Link
                    href="/posts"
                    className="mt-2 block text-sm text-zinc-600 transition hover:text-[#F53003]"
                >
                    Xem blog bên ngoài →
                </Link>
            </div>

            {user && (
                <div className="mt-auto border-t border-zinc-100 p-4">
                    <div className="flex items-center gap-3 rounded-xl bg-zinc-50 p-3">
                        <Avatar name={user.name} size="md" />
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-zinc-900">{user.name}</p>
                            <p className="truncate text-xs text-zinc-500">{user.email}</p>
                        </div>
                    </div>

                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900"
                    >
                        <LogoutIcon className="size-4" />
                        Đăng xuất
                    </Link>
                </div>
            )}
        </aside>
    );
}

function SidebarLink({
    href,
    active,
    icon,
    children,
}: {
    href: string;
    active: boolean;
    icon: ReactNode;
    children: ReactNode;
}) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                active ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
        >
            {icon}
            {children}
        </Link>
    );
}
