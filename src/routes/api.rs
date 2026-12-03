use laravel::prelude::*;
use serde_json::json;

use crate::http::handlers::api;

pub fn routes(route: &mut Router) {
    route.get("/version", async || Json(json!({ "laravel": laravel::VERSION })));

    route.get("/posts", api::list_posts);
    route.get("/posts/{post:slug}", api::show_post);
    route.post("/posts", api::create_post);
}
