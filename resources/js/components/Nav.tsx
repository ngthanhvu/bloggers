import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

interface AuthUser {
    name: string;
}

export default function Nav() {
    const page = usePage();
    const { auth } = page.props as unknown as { auth: { user: AuthUser | null } };
    const user = auth.user;

    return (
        <header className="sticky top-0 z-20 border-b border-zinc-200/60 bg-white/75 backdrop-blur-xl backdrop-saturate-150">
            <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
                <Link href="/posts" className="group flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F53003] to-[#ff7a3d] text-sm font-bold text-white shadow-md shadow-orange-500/25 ring-1 ring-white/30 transition group-hover:shadow-lg group-hover:shadow-orange-500/30">
                        L
                    </span>
                    <span className="leading-tight">
                        <span className="block text-sm font-semibold text-zinc-900">
                            Laravel<span className="text-[#F53003]">·Rust</span>
                        </span>
                        <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-400">
                            Mini Blog
                        </span>
                    </span>
                </Link>

                <nav className="flex items-center gap-1.5 text-sm">
                    <NavLink href="/posts" active={page.url === '/' || page.url.startsWith('/posts')}>
                        Bài viết
                    </NavLink>

                    {user && (
                        <NavLink href="/dashboard" active={page.url.startsWith('/dashboard')}>
                            Dashboard
                        </NavLink>
                    )}

                    {user ? (
                        <>
                            <Link
                                href="/posts/create"
                                className="ml-2 rounded-full bg-gradient-to-b from-[#ff4d1f] to-[#e02900] px-4.5 py-2 font-medium text-white shadow-md shadow-orange-500/25 transition hover:brightness-110 active:scale-[0.98]"
                            >
                                Viết bài
                            </Link>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="rounded-full px-3.5 py-2 font-medium text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
                            >
                                Thoát
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="rounded-full px-3.5 py-2 font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
                            >
                                Đăng nhập
                            </Link>
                            <Link
                                href="/register"
                                className="ml-2 rounded-full bg-zinc-900 px-5 py-2 font-medium text-white shadow-md shadow-zinc-900/10 transition hover:bg-zinc-700 active:scale-[0.98]"
                            >
                                Đăng ký
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
    return (
        <Link
            href={href}
            className={`rounded-full px-3.5 py-2 font-medium transition ${
                active ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
            }`}
        >
            {children}
        </Link>
    );
}
