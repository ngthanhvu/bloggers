import PostEditor from '../../components/PostEditor';
import type { Post } from '../../lib/format';

interface Props {
    post: Post;
}

export default function Edit({ post }: Props) {
    return (
        <PostEditor
            heading="Chỉnh sửa"
            action={`/posts/${post.slug}`}
            method="put"
            submitLabel="Lưu thay đổi"
            backHref={`/posts/${post.slug}`}
            backLabel={post.title}
            initial={{
                title: post.title,
                category: post.category,
                excerpt: post.excerpt ?? '',
                body: post.body,
            }}
        />
    );
}
