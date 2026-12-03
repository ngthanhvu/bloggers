import { useRef, useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { ArrowLeftIcon, BoldIcon, CodeIcon, HeadingIcon, ItalicIcon, LinkIcon, ListIcon, QuoteIcon } from './Icons';
import { MARKDOWN_PROSE, readingTime, wordCount } from '../lib/format';

const CATEGORIES = ['Rust', 'Laravel', 'Frontend', 'DevOps', 'Chung'];

interface FormState {
    title: string;
    category: string;
    excerpt: string;
    body: string;
}

interface Props {
    heading: string;
    action: string;
    method: 'post' | 'put';
    initial: FormState;
    submitLabel: string;
    backHref: string;
    backLabel: string;
}

export default function PostEditor({ heading, action, method, initial, submitLabel, backHref, backLabel }: Props) {
    const { data, setData, post, put, processing, errors } = useForm<FormState>(initial);
    const bodyRef = useRef<HTMLTextAreaElement>(null);
    const [tab, setTab] = useState<'write' | 'preview'>('write');

    function submit(event: React.FormEvent) {
        event.preventDefault();
        if (method === 'put') {
            put(action);
        } else {
            post(action);
        }
    }

    function surround(before: string, after: string = before, placeholder = '') {
        const el = bodyRef.current;
        if (!el) return;

        const start = el.selectionStart;
        const end = el.selectionEnd;
        const selected = data.body.slice(start, end) || placeholder;
        const next = data.body.slice(0, start) + before + selected + after + data.body.slice(end);

        setData('body', next);

        requestAnimationFrame(() => {
            el.focus();
            el.setSelectionRange(start + before.length, start + before.length + selected.length);
        });
    }

    function prefixLines(prefix: string) {
        const el = bodyRef.current;
        if (!el) return;

        const start = el.selectionStart;
        const end = el.selectionEnd;
        const body = data.body;
        const lineStart = body.lastIndexOf('\n', start - 1) + 1;
        const lineEnd = body.indexOf('\n', end) === -1 ? body.length : body.indexOf('\n', end);
        const lines = body.slice(lineStart, lineEnd).split('\n');
        const prefixed = lines.map((line) => `${prefix}${line}`).join('\n');

        setData('body', body.slice(0, lineStart) + prefixed + body.slice(lineEnd));
    }

    const words = wordCount(data.body);
    const minutes = readingTime(data.body);

    return (
        <div className="flex h-screen overflow-hidden bg-zinc-50 text-zinc-900">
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
                            {heading}
                        </span>
                    </span>
                </div>

                <Link
                    href={backHref}
                    className="mx-5 mt-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3.5 py-1.5 text-sm font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900"
                >
                    <ArrowLeftIcon className="size-4" />
                    Quay lại
                </Link>

                <div className="mt-6 flex-1 space-y-7 overflow-y-auto px-5 pb-5">
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Chuyên mục</h3>
                        <div className="mt-3 space-y-1.5">
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setData('category', category)}
                                    className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                                        data.category === category
                                            ? 'bg-zinc-900 text-white'
                                            : 'text-zinc-600 hover:bg-zinc-100'
                                    }`}
                                >
                                    {category}
                                    {data.category === category && (
                                        <span className="size-1.5 rounded-full bg-[#ff7a3d]" />
                                    )}
                                </button>
                            ))}
                        </div>
                        {errors.category && <p className="mt-1.5 text-sm text-red-600">{errors.category}</p>}
                    </div>

                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Thống kê</h3>
                        <dl className="mt-3 space-y-2.5 text-sm">
                            <Stat label="Số từ" value={words.toLocaleString('vi-VN')} />
                            <Stat label="Thời gian đọc" value={`${minutes} phút`} />
                            <Stat
                                label="Tiêu đề"
                                value={`${data.title.length}/255`}
                                warn={data.title.length > 240}
                            />
                        </dl>
                    </div>

                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Mẹo nhanh</h3>
                        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-500">
                            <li>
                                <code className="rounded bg-orange-50 px-1 py-0.5 text-orange-900">## Tiêu đề</code> mục
                                lớn
                            </li>
                            <li>
                                <code className="rounded bg-orange-50 px-1 py-0.5 text-orange-900">**đậm**</code> ·{' '}
                                <code className="rounded bg-orange-50 px-1 py-0.5 text-orange-900">*nghiêng*</code>
                            </li>
                            <li>
                                <code className="rounded bg-orange-50 px-1 py-0.5 text-orange-900">```rust</code> code
                                block
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-zinc-100 p-5">
                    <button
                        type="submit"
                        form="post-editor"
                        disabled={processing}
                        className="w-full rounded-full bg-gradient-to-b from-[#ff4d1f] to-[#e02900] px-4 py-2.5 text-sm font-medium text-white shadow-md shadow-orange-500/25 transition hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
                    >
                        {processing ? 'Đang lưu...' : submitLabel}
                    </button>
                    <Link
                        href={backHref}
                        className="mt-3 block text-center text-sm text-zinc-500 transition hover:text-zinc-900"
                    >
                        Hủy
                    </Link>
                </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-center justify-between gap-3 border-b border-zinc-200/70 bg-white px-4 py-3 md:hidden">
                    <Link href={backHref} className="flex items-center gap-2 text-sm font-medium text-zinc-600">
                        <ArrowLeftIcon className="size-4" />
                        {backLabel}
                    </Link>
                    <button
                        type="submit"
                        form="post-editor"
                        disabled={processing}
                        className="rounded-full bg-[#F53003] px-4 py-1.5 text-sm font-medium text-white disabled:opacity-50"
                    >
                        {processing ? 'Đang lưu...' : submitLabel}
                    </button>
                </div>

                <form id="post-editor" onSubmit={submit} className="flex-1 overflow-y-auto">
                    <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10 sm:py-10">
                        <input
                            name="title"
                            type="text"
                            required
                            autoFocus
                            maxLength={255}
                            value={data.title}
                            onChange={(event) => setData('title', event.target.value)}
                            placeholder="Tiêu đề bài viết..."
                            className="w-full border-0 bg-transparent text-3xl font-bold tracking-tight text-zinc-900 outline-none placeholder:text-zinc-300"
                        />
                        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}

                        <div className="mt-6 grid gap-5 md:hidden">
                            <div>
                                <label className="mb-2 block text-sm font-medium">Chuyên mục</label>
                                <div className="flex flex-wrap gap-2">
                                    {CATEGORIES.map((category) => (
                                        <button
                                            key={category}
                                            type="button"
                                            onClick={() => setData('category', category)}
                                            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                                                data.category === category
                                                    ? 'bg-zinc-900 text-white'
                                                    : 'border border-zinc-200 text-zinc-600 hover:bg-zinc-50'
                                            }`}
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                                {errors.category && <p className="mt-1.5 text-sm text-red-600">{errors.category}</p>}
                            </div>
                        </div>

                        <div className="mt-5">
                            <label htmlFor="excerpt" className="mb-2 block text-sm font-medium">
                                Tóm tắt <span className="font-normal text-zinc-400">(hiển thị ở danh sách)</span>
                            </label>
                            <textarea
                                id="excerpt"
                                name="excerpt"
                                rows={2}
                                value={data.excerpt}
                                onChange={(event) => setData('excerpt', event.target.value)}
                                placeholder="Một hai câu tóm tắt cho người đọc lướt nhanh..."
                                className="w-full resize-none rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm outline-none transition placeholder:text-zinc-400 focus:border-[#F53003] focus:ring-2 focus:ring-orange-100"
                            />
                            {errors.excerpt && <p className="mt-1.5 text-sm text-red-600">{errors.excerpt}</p>}
                        </div>

                        <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200/70 bg-white shadow-sm">
                            <div className="flex items-center justify-between border-b border-zinc-100 pr-4 xl:pr-4">
                                <div className="flex flex-wrap items-center gap-0.5 py-2 pl-3">
                                    <ToolButton title="Đậm (**văn bản**)" onClick={() => surround('**')}>
                                        <BoldIcon />
                                    </ToolButton>
                                    <ToolButton title="Nghiêng (*văn bản*)" onClick={() => surround('*')}>
                                        <ItalicIcon />
                                    </ToolButton>
                                    <ToolButton title="Tiêu đề mục (## Tiêu đề)" onClick={() => prefixLines('## ')}>
                                        <HeadingIcon />
                                    </ToolButton>
                                    <span className="mx-1 h-4 w-px bg-zinc-200" />
                                    <ToolButton title="Danh sách (- mục)" onClick={() => prefixLines('- ')}>
                                        <ListIcon />
                                    </ToolButton>
                                    <ToolButton title="Trích dẫn (> văn bản)" onClick={() => prefixLines('> ')}>
                                        <QuoteIcon />
                                    </ToolButton>
                                    <ToolButton title="Code inline (`code`)" onClick={() => surround('`')}>
                                        <CodeIcon />
                                    </ToolButton>
                                    <ToolButton title="Code block" onClick={() => surround('```\n', '\n```', 'code')}>
                                        <span className="block font-mono text-[11px] font-semibold leading-4">
                                            {'{ }'}
                                        </span>
                                    </ToolButton>
                                    <ToolButton
                                        title="Liên kết [chữ](url)"
                                        onClick={() => surround('[', '](https://)', 'liên kết')}
                                    >
                                        <LinkIcon />
                                    </ToolButton>
                                </div>

                                <div className="flex gap-1.5 xl:hidden">
                                    <TabButton active={tab === 'write'} onClick={() => setTab('write')}>
                                        Viết
                                    </TabButton>
                                    <TabButton active={tab === 'preview'} onClick={() => setTab('preview')}>
                                        Xem trước
                                    </TabButton>
                                </div>
                            </div>

                            <div className="grid xl:grid-cols-2">
                                <div className={tab === 'write' ? '' : 'hidden xl:block'}>
                                    <textarea
                                        ref={bodyRef}
                                        name="body"
                                        required
                                        rows={18}
                                        value={data.body}
                                        onChange={(event) => setData('body', event.target.value)}
                                        placeholder={
                                            'Viết bằng Markdown...\n\n## Mục lớn\n\nĐoạn văn với **chữ đậm** và `code`.\n\n- danh sách\n- các mục'
                                        }
                                        className="min-h-[55vh] w-full resize-y border-0 bg-transparent px-6 py-5 text-[15px] leading-8 text-zinc-800 outline-none placeholder:text-zinc-300"
                                    />
                                    {errors.body && <p className="px-6 pb-4 text-sm text-red-600">{errors.body}</p>}
                                </div>

                                <div
                                    className={`border-t border-zinc-100 xl:border-t-0 xl:border-l ${
                                        tab === 'preview' ? '' : 'hidden xl:block'
                                    }`}
                                >
                                    <div className="min-h-[55vh] px-6 py-5">
                                        {data.body.trim() ? (
                                            <div className={MARKDOWN_PROSE}>
                                                <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.body}</ReactMarkdown>
                                            </div>
                                        ) : (
                                            <p className="text-sm italic text-zinc-300">
                                                Bắt đầu gõ — bản xem trước hiển thị ngay tại đây.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>

                <div className="flex items-center justify-between border-t border-zinc-200/70 bg-white px-6 py-3 text-xs text-zinc-400 sm:px-10">
                    <span>
                        {words.toLocaleString('vi-VN')} từ · {minutes} phút đọc · {data.title.length}/255 ký tự tiêu đề
                    </span>
                    <span>Markdown · GFM</span>
                </div>
            </div>
        </div>
    );
}

function Stat({ label, value, warn = false }: { label: string; value: string; warn?: boolean }) {
    return (
        <div className="flex items-center justify-between">
            <dt className="text-zinc-500">{label}</dt>
            <dd className={`font-semibold ${warn ? 'text-amber-600' : 'text-zinc-800'}`}>{value}</dd>
        </div>
    );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                active ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-100'
            }`}
        >
            {children}
        </button>
    );
}

function ToolButton({ title, onClick, children }: { title: string; onClick: () => void; children: React.ReactNode }) {
    return (
        <button
            type="button"
            title={title}
            onClick={onClick}
            className="rounded-md p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
        >
            {children}
        </button>
    );
}
