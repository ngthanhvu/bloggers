use laravel::testing::prelude::*;

#[laravel::test]
async fn the_root_redirects_to_the_posts_page(app: Application) {
    app.get("/").await.assert_redirect_to("/posts");
}
