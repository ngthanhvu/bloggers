use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("posts", |table| {
            table.id();
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.string("title");
            table.string("slug").unique();
            table.string("category").default("Chung");
            table.text("body");
            table.text("excerpt").nullable();
            table.big_integer("views").default(0);
            table.timestamp("published_at").nullable();
            table.timestamps();

            table.index("published_at");
        })
        .await
}
