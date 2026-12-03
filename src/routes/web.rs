use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::{auth, dashboard, posts};

pub fn routes(route: &mut Router) {
    route.redirect("/", "/posts");

    route.get("/posts", posts::index);
    route.get("/posts/{post:slug}", posts::show);

    route.middleware(Authenticate).group(|route| {
        route.get("/dashboard", dashboard::show);
        route.get("/dashboard/posts", dashboard::posts);
        route.post("/logout", auth::logout);

        route.get("/posts/create", posts::create);
        route.post("/posts", posts::store);
        route.get("/posts/{post:slug}/edit", posts::edit);
        route.put("/posts/{post:slug}", posts::update);
        route.delete("/posts/{post:slug}", posts::destroy);
    });

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
        route.get("/register", auth::show_register);
        route.post("/register", auth::register);
    });

    route.fallback(async || laravel::abort(404));
}
