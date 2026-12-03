import { avatarClass, initials } from '../lib/format';

interface Props {
    name: string;
    size?: 'sm' | 'md' | 'lg';
}

const SIZES = {
    sm: 'size-7 text-[10px]',
    md: 'size-9 text-xs',
    lg: 'size-12 text-sm',
};

export default function Avatar({ name, size = 'md' }: Props) {
    return (
        <span
            className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${avatarClass(name)} ${SIZES[size]}`}
            title={name}
        >
            {initials(name)}
        </span>
    );
}
