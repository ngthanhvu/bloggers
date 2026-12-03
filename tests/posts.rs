use app::models::{Post, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_posts_page_lists_published_posts(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    Post::factory()
        .published()
        .count(2)
        .for_(Post::user, &user)
        .create()
        .await?;

    Post::factory().count(1).for_(Post::user, &user).create().await?;

    app.get("/posts").await.assert_ok().assert_see(user.name.as_str());

    Ok(())
}

#[laravel::test]
async fn authenticated_users_can_create_posts(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/posts")
        .acting_as(&user)
        .from("/posts/create")
        .form([
            ("title", "My first post"),
            ("category", "Rust"),
            ("body", "Hello from the test suite."),
        ])
        .await
        .assert_redirect();

    app.assert_database_has("posts", json!({ "title": "My first post", "user_id": user.id }))
        .await;

    Ok(())
}

#[laravel::test]
async fn slugs_are_generated_from_vietnamese_titles(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/posts")
        .acting_as(&user)
        .from("/posts/create")
        .form([
            ("title", "Chào mừng đến với Laravel for Rust"),
            ("category", "Rust"),
            ("body", "Xin chào."),
        ])
        .await
        .assert_redirect();

    app.assert_database_has("posts", json!({ "slug": "chao-mung-den-voi-laravel-for-rust" }))
        .await;

    Ok(())
}

#[laravel::test]
async fn duplicate_titles_get_unique_slugs(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    for _ in 0..2 {
        app.post("/posts")
            .acting_as(&user)
            .from("/posts/create")
            .form([("title", "Same title"), ("category", "Rust"), ("body", "Xin chào.")])
            .await
            .assert_redirect();
    }

    app.assert_database_has("posts", json!({ "slug": "same-title" })).await;
    app.assert_database_has("posts", json!({ "slug": "same-title-2" }))
        .await;

    Ok(())
}

#[laravel::test]
async fn guests_cannot_create_posts(app: Application) {
    app.post("/posts")
        .form([("title", "Guest post"), ("body", "Nope.")])
        .await
        .assert_redirect_to("/login");
}

#[laravel::test]
async fn post_validation_requires_title_and_body(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/posts")
        .acting_as(&user)
        .from("/posts/create")
        .form([("title", "")])
        .await
        .assert_redirect_back_with_errors(&["title", "body"]);

    app.assert_database_empty("posts").await;

    Ok(())
}

#[laravel::test]
async fn guests_cannot_view_draft_posts(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let post = Post::factory().for_(Post::user, &user).create().await?;

    app.get(format!("/posts/{}", post.slug)).await.assert_forbidden();

    app.get(format!("/posts/{}", post.slug))
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_see(post.title.as_str());

    Ok(())
}

#[laravel::test]
async fn users_cannot_edit_others_posts(app: Application) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let intruder = User::factory().create().await?;
    let post = Post::factory().for_(Post::user, &owner).create().await?;

    app.get(format!("/posts/{}/edit", post.slug))
        .acting_as(&intruder)
        .await
        .assert_forbidden();

    app.put(format!("/posts/{}", post.slug))
        .acting_as(&intruder)
        .form([("title", "Hacked"), ("category", "Rust"), ("body", "Not yours.")])
        .await
        .assert_forbidden();

    app.assert_database_missing("posts", json!({ "title": "Hacked" })).await;

    Ok(())
}

#[laravel::test]
async fn owners_can_update_and_delete_their_posts(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let post = Post::factory().published().for_(Post::user, &user).create().await?;

    app.put(format!("/posts/{}", post.slug))
        .acting_as(&user)
        .form([("title", "Updated title"), ("category", "Rust"), ("body", &post.body)])
        .await
        .assert_redirect();

    app.assert_database_has("posts", json!({ "title": "Updated title" }))
        .await;

    app.delete(format!("/posts/{}", post.slug))
        .acting_as(&user)
        .await
        .assert_redirect();

    app.assert_database_empty("posts").await;

    Ok(())
}
