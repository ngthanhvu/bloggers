import PostEditor from '../../components/PostEditor';

export default function Create() {
    return (
        <PostEditor
            heading="Trình soạn thảo"
            action="/posts"
            method="post"
            submitLabel="Xuất bản"
            backHref="/posts"
            backLabel="Bài viết"
            initial={{
                title: '',
                category: 'Chung',
                excerpt: '',
                body: '',
            }}
        />
    );
}
