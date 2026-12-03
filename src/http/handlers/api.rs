use laravel::model::create;
use laravel::prelude::*;
use serde_json::{Value, json};

use super::posts::unique_slug;
use crate::models::{Post, User};

pub async fn list_posts() -> laravel::Result<Json<Value>> {
    let posts = Post::query()
        .filter(Post::is_published())
        .with(Post::user)
        .order_by(Post::created_at.desc())
        .order_by(Post::id.desc())
        .limit(50)
        .get()
        .await?;

    Ok(Json(json!({ "data": posts })))
}

pub async fn show_post(mut post: Post) -> laravel::Result<Json<Value>> {
    post.load(Post::user).await?;

    Ok(Json(json!({ "data": post })))
}

#[laravel::input(fills = Post)]
#[validate(anyone)]
pub struct ApiNewPost {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(required)]
    pub body: String,
    #[validate(required, exists(User::id))]
    pub user_id: i64,
}

pub async fn create_post(Valid(input): Valid<ApiNewPost>) -> laravel::Result<(StatusCode, Json<Value>)> {
    let slug = unique_slug(&input.title).await?;

    let post = create!(Post {
        slug,
        published_at: laravel::now(),
        ..&input
    })
    .await?;

    Ok((StatusCode::CREATED, Json(json!({ "data": post }))))
}
