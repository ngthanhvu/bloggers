import { Link, usePage } from '@inertiajs/react';

interface AuthUser {
    name: string;
}

export default function Footer() {
    const { auth } = usePage().props as unknown as { auth: { user: AuthUser | null } };
    const user = auth.user;

    return (
        <footer className="border-t border-zinc-200/60 bg-white">
            <div className="mx-auto w-full max-w-6xl px-6 py-12">
                <div className="flex flex-col justify-between gap-10 md:flex-row">
                    <div className="max-w-xs">
                        <Link href="/posts" className="flex items-center gap-2.5">
                            <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#F53003] to-[#ff7a3d] text-xs font-bold text-white shadow-sm shadow-orange-500/25">
                                L
                            </span>
                            <span className="text-sm font-semibold text-zinc-900">
                                Laravel<span className="text-[#F53003]">·Rust</span>
                            </span>
                        </Link>
                        <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                            Mini blog demo về Laravel for Rust — Inertia v3, React 19, Tailwind CSS v4 và
                            PostgreSQL.
                        </p>
                    </div>

                    <div className="flex gap-16">
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                Khám phá
                            </h3>
                            <ul className="mt-4 space-y-2.5 text-sm">
                                <li>
                                    <Link
                                        href="/posts"
                                        className="text-zinc-600 transition hover:text-[#F53003]"
                                    >
                                        Tất cả bài viết
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={user ? '/dashboard' : '/login'}
                                        className="text-zinc-600 transition hover:text-[#F53003]"
                                    >
                                        {user ? 'Dashboard' : 'Đăng nhập'}
                                    </Link>
                                </li>
                                {user && (
                                    <li>
                                        <Link
                                            href="/posts/create"
                                            className="text-zinc-600 transition hover:text-[#F53003]"
                                        >
                                            Viết bài mới
                                        </Link>
                                    </li>
                                )}
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                Tài liệu
                            </h3>
                            <ul className="mt-4 space-y-2.5 text-sm">
                                <li>
                                    <a
                                        href="https://laravel.com/rust/docs"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-zinc-600 transition hover:text-[#F53003]"
                                    >
                                        Laravel for Rust
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://inertiajs.com"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-zinc-600 transition hover:text-[#F53003]"
                                    >
                                        Inertia
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://tailwindcss.com"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-zinc-600 transition hover:text-[#F53003]"
                                    >
                                        Tailwind CSS
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-100 pt-6 text-xs text-zinc-400 sm:flex-row">
                    <p>© 2026 Laravel·Rust Mini Blog</p>
                    <p>Dữ liệu demo — 20 bài viết từ database seeder</p>
                </div>
            </div>
        </footer>
    );
}
