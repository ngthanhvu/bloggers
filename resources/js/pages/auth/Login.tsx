import { Form, Link } from '@inertiajs/react';

import Footer from '../../components/Footer';
import Nav from '../../components/Nav';

const inputClass =
    'w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm outline-none transition placeholder:text-zinc-400 focus:border-[#F53003] focus:ring-2 focus:ring-orange-100';

interface Props {
    status?: string;
}

export default function Login({ status }: Props) {
    return (
        <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900">
            <Nav />

            <main className="mx-auto mt-16 w-full max-w-md flex-1 px-6">
                <div className="rounded-2xl border border-zinc-200/70 bg-white p-8 shadow-sm">
                    <h1 className="text-2xl font-bold tracking-tight">Đăng nhập</h1>
                    <p className="mt-1.5 text-sm text-zinc-500">
                        Tài khoản demo: <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs">test@example.com</code>{' '}
                        / <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs">password</code>
                    </p>

                    {status && (
                        <p className="mt-4 rounded-lg bg-green-50 px-3.5 py-2.5 text-sm text-green-700">{status}</p>
                    )}

                    <Form action="/login" method="post" className="mt-6 space-y-5">
                        {({ errors, processing }) => (
                            <>
                                <div>
                                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                                        Email
                                    </label>
                                    <input id="email" name="email" type="email" required autoFocus className={inputClass} />
                                    {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
                                        Mật khẩu
                                    </label>
                                    <input id="password" name="password" type="password" required className={inputClass} />
                                    {errors.password && (
                                        <p className="mt-1.5 text-sm text-red-600">{errors.password}</p>
                                    )}
                                </div>

                                <label className="flex items-center gap-2.5 text-sm text-zinc-600">
                                    <input
                                        id="remember"
                                        name="remember"
                                        type="checkbox"
                                        className="size-4 rounded border-zinc-300 accent-[#F53003]"
                                    />
                                    Ghi nhớ đăng nhập
                                </label>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-full bg-[#F53003] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#d42b02] disabled:opacity-50"
                                >
                                    {processing ? 'Đang đăng nhập...' : 'Đăng nhập'}
                                </button>
                            </>
                        )}
                    </Form>
                </div>

                <p className="mt-6 text-center text-sm text-zinc-600">
                    Chưa có tài khoản?{' '}
                    <Link href="/register" className="font-medium text-[#F53003] hover:underline">
                        Đăng ký ngay
                    </Link>
                </p>
            </main>

            <Footer />
        </div>
    );
}
