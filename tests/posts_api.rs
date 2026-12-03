use app::models::{Post, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_api_lists_only_published_posts(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    Post::factory()
        .published()
        .count(2)
        .for_(Post::user, &user)
        .create()
        .await?;

    Post::factory().count(1).for_(Post::user, &user).create().await?;

    app.get("/api/posts")
        .await
        .assert_ok()
        .assert_json_count_at("data", 2)
        .assert_json_path_where("data.0.user.name", |name: String| !name.is_empty());

    Ok(())
}

#[laravel::test]
async fn the_api_shows_a_single_post(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let post = Post::factory().published().for_(Post::user, &user).create().await?;

    app.get(format!("/api/posts/{}", post.slug))
        .await
        .assert_ok()
        .assert_json(json!({ "data": { "title": post.title, "user_id": user.id } }));

    Ok(())
}

#[laravel::test]
async fn the_api_returns_404_for_missing_posts(app: Application) {
    app.get("/api/posts/999999").await.assert_not_found();
}

#[laravel::test]
async fn the_api_validates_its_input(app: Application) {
    app.post("/api/posts")
        .json(json!({ "title": "x" }))
        .await
        .assert_unprocessable()
        .assert_invalid(&["body", "user_id"]);
}

#[laravel::test]
async fn the_api_creates_posts(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/api/posts")
        .json(json!({
            "title": "Created via curl",
            "body": "This post came in as JSON.",
            "user_id": user.id,
        }))
        .await
        .assert_created();

    app.assert_database_has("posts", json!({ "title": "Created via curl", "user_id": user.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn the_api_rejects_unknown_users(app: Application) {
    app.post("/api/posts")
        .json(json!({
            "title": "Orphan post",
            "body": "Nobody owns this.",
            "user_id": 999999,
        }))
        .await
        .assert_invalid(&["user_id"]);
}
