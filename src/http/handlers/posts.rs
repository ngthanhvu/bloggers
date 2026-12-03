use laravel::auth::{Auth, Authenticated};
use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::Serialize;

use crate::models::{Post, PostPolicy, User};
use crate::support::slugify;

pub(crate) async fn unique_slug(title: &str) -> laravel::Result<String> {
    let base = slugify(title);
    let mut slug = base.clone();
    let mut suffix = 1;

    while Post::first_where(Post::slug.eq(&slug)).await?.is_some() {
        suffix += 1;
        slug = format!("{base}-{suffix}");
    }

    Ok(slug)
}

#[laravel::query]
#[derive(Serialize)]
pub struct PostFilters {
    search: Option<String>,
}

pub async fn index(auth: Auth<User>, Query(filters): Query<PostFilters>) -> laravel::Result<Page> {
    head::merge(Head::new().title("Bài viết"));

    let mut condition = Post::is_published();

    if let Some(user) = auth.user().await? {
        condition |= Post::by(&user);
    }

    let posts = Post::query()
        .filter(condition)
        .filter(filters.search.as_ref().map(|term| Post::title.contains(term)))
        .with(Post::user)
        .order_by(Post::created_at.desc())
        .order_by(Post::id.desc())
        .paginate(9)
        .await?;

    Ok(inertia::render("Posts/Index", props! { posts, filters }))
}

pub async fn show(auth: Auth<User>, mut post: Post) -> laravel::Result<Page> {
    head::merge(Head::new().title(post.title.as_str()));

    auth.authorize(PostPolicy::view, &post).await?;

    let can_edit = auth.can(PostPolicy::update, &post).await?;

    post.load(Post::user).await?;

    update!(post { views += 1 }).await?;

    Ok(inertia::render("Posts/Show", props! { post, can_edit }))
}

pub async fn create() -> Page {
    head::merge(Head::new().title("Viết bài mới"));

    inertia::render("Posts/Create", props! {})
}

#[laravel::input(fills = Post)]
#[validate(authenticated)]
pub struct NewPost {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(one_of("Rust", "Laravel", "Frontend", "DevOps", "Chung"))]
    pub category: String,
    #[validate(required)]
    pub body: String,
    pub excerpt: Option<String>,
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<NewPost>,
) -> laravel::Result<Redirect> {
    let slug = unique_slug(&input.title).await?;

    let post = create!(Post {
        user: &user,
        slug,
        published_at: laravel::now(),
        ..&input
    })
    .await?;

    Ok(redirect!(show, &post))
}

pub async fn edit(user: Authenticated<User>, post: Post) -> laravel::Result<Page> {
    head::merge(Head::new().title(format!("Chỉnh sửa: {}", post.title).as_str()));

    user.authorize(PostPolicy::update, &post).await?;

    Ok(inertia::render("Posts/Edit", props! { post }))
}

#[laravel::input(fills = Post)]
#[validate(authorize(PostPolicy::update, route("post")))]
pub struct EditPost {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(one_of("Rust", "Laravel", "Frontend", "DevOps", "Chung"))]
    pub category: String,
    #[validate(required)]
    pub body: String,
    pub excerpt: Option<String>,
}

pub async fn update(mut post: Post, Valid(input): Valid<EditPost>) -> laravel::Result<Redirect> {
    update!(post { ..input }).await?;

    Ok(redirect!(show, &post))
}

pub async fn destroy(user: Authenticated<User>, post: Post) -> laravel::Result<Redirect> {
    user.authorize(PostPolicy::delete, &post).await?;

    post.delete().await?;

    Ok(redirect!(index))
}
