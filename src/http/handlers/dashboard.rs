use laravel::auth::Authenticated;
use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

use crate::models::{Post, User};

#[laravel::auth::page(home)]
pub async fn show(user: Authenticated<User>) -> laravel::Result<Page> {
    head::merge(Head::new().title("Tổng quan"));

    let user: &User = &user;

    let posts_count = user.posts().count().await?;
    let published_count = user.posts().filter(Post::is_published()).count().await?;
    let drafts_count = user.posts().filter(Post::published_at.is_null()).count().await?;
    let views_sum = user.posts().sum(Post::views).await?.unwrap_or(0);

    let recent_posts = Post::query()
        .filter(Post::by(user))
        .order_by(Post::created_at.desc())
        .order_by(Post::id.desc())
        .limit(5)
        .get()
        .await?;

    Ok(inertia::render(
        "Dashboard/Index",
        props! { posts_count, published_count, drafts_count, views_sum, recent_posts },
    ))
}

pub async fn posts(user: Authenticated<User>) -> laravel::Result<Page> {
    head::merge(Head::new().title("Bài viết của tôi"));

    let user: &User = &user;

    let posts = Post::query()
        .filter(Post::by(user))
        .order_by(Post::created_at.desc())
        .order_by(Post::id.desc())
        .paginate(10)
        .await?;

    Ok(inertia::render("Dashboard/Posts", props! { posts }))
}
