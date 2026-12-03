use laravel::auth::policy;
use laravel::db::Condition;
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::User;

#[model(route_key = "slug")]
pub struct Post {
    pub id: i64,
    pub user_id: i64,
    pub title: String,
    pub slug: String,
    #[default]
    pub category: String,
    pub body: String,
    pub excerpt: Option<String>,
    #[default]
    pub views: i64,
    pub published_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
}

impl Post {
    pub fn is_published() -> Condition {
        Post::published_at.is_not_null()
    }

    pub fn by(user: &User) -> Condition {
        Post::user_id.eq(user.id)
    }
}

pub struct PostPolicy;

#[policy]
impl PostPolicy {
    pub fn view(user: Option<&User>, post: &Post) -> bool {
        post.published_at.is_some() || user.is_some_and(|user| user.id == post.user_id)
    }

    pub fn update(user: &User, post: &Post) -> bool {
        user.id == post.user_id
    }

    pub fn delete(user: &User, post: &Post) -> bool {
        user.id == post.user_id
    }
}

#[factory(Post)]
pub struct PostFactory;

impl PostFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Post> {
        create!(Post {
            user: User::factory(),
            title: fake.sentence(),
            slug: fake.slug(),
            category: "Rust",
            body: fake.paragraphs(4),
            excerpt: fake.paragraph(),
            views: fake.number(50..=2000),
        })
    }

    pub fn published(self) -> Self {
        self.state(|post, _| post.published_at(laravel::now()))
    }
}
