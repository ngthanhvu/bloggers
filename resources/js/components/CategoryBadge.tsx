import { categoryClass } from '../lib/format';

export default function CategoryBadge({ category }: { category: string }) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryClass(category)}`}
        >
            {category}
        </span>
    );
}
