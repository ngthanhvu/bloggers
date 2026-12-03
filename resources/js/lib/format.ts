export interface User {
    id: number;
    name: string;
    email: string;
}

export interface Post {
    id: number;
    title: string;
    slug: string;
    category: string;
    body: string;
    excerpt: string | null;
    views: number;
    published_at: string | null;
    created_at: string;
    updated_at: string;
    user: User;
}

export interface Paginator<T> {
    data: T[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
    total: number;
}

const CATEGORY_STYLES: Record<string, string> = {
    Rust: 'bg-orange-100 text-orange-700',
    Laravel: 'bg-red-100 text-red-700',
    Frontend: 'bg-sky-100 text-sky-700',
    DevOps: 'bg-emerald-100 text-emerald-700',
    Chung: 'bg-zinc-100 text-zinc-700',
};

export function categoryClass(category: string): string {
    return CATEGORY_STYLES[category] ?? 'bg-zinc-100 text-zinc-700';
}

const AVATAR_COLORS = ['bg-[#F53003]', 'bg-sky-600', 'bg-emerald-600', 'bg-violet-600', 'bg-rose-500', 'bg-amber-600'];

export function avatarClass(name: string): string {
    const hash = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export function initials(name: string): string {
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] ?? '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
    return (first + last).toUpperCase();
}

export function formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('vi-VN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

export function formatViews(views: number): string {
    if (views >= 1000) {
        return `${(views / 1000).toFixed(1).replace('.', ',')}k`;
    }
    return views.toLocaleString('vi-VN');
}

export function readingTime(body: string): number {
    const words = body.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 200));
}

export function wordCount(body: string): number {
    return body.trim() ? body.trim().split(/\s+/).filter(Boolean).length : 0;
}

export const MARKDOWN_PROSE =
    'prose prose-zinc max-w-none prose-headings:tracking-tight prose-a:text-[#F53003] prose-a:decoration-[#F53003]/30 prose-a:underline-offset-2 prose-blockquote:border-[#F53003]/60 prose-blockquote:not-italic prose-blockquote:text-zinc-600 prose-hr:border-zinc-200';
