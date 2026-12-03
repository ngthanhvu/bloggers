use laravel::db::seeder;
use laravel::model::create;
use laravel::prelude::*;

use crate::models::{Post, User};
use crate::support::slugify;

struct SeedPost {
    title: &'static str,
    category: &'static str,
    excerpt: &'static str,
    body: &'static str,
    views: i64,
    days_ago: i64,
}

const POSTS: [SeedPost; 20] = [
    SeedPost {
        title: "Rust và ownership: vì sao borrow checker lại là bạn thân",
        category: "Rust",
        excerpt: "Nhức đầu nhất khi học Rust là borrow checker — nhưng chính nó giúp bạn ngủ ngon hơn mỗi đêm deploy.",
        body: "Sáng tạo ra giá trị, chiều nó bị compiler mắng vì mượn sai chỗ — đó là chuyện thường ngày của người viết Rust. Ownership không phải rào cản, mà là một **bản hợp đồng rõ ràng**: mỗi giá trị có đúng một chủ, và mượn thì phải trả.\n\n## Ba quy tắc vàng\n\n- Mỗi giá trị có đúng một *owner*\n- Khi owner ra khỏi scope, giá trị được giải phóng tự động\n- Cùng lúc chỉ được **hoặc** mượn bất biến nhiều nơi, **hoặc** mượn khả biến một nơi\n\nBorrow checker đọc code của bạn kỹ hơn chính bạn. Nó bắt race condition, use-after-free, dangling pointer — tất cả những bug vốn chỉ lộ mặt lúc 3 giờ sáng ở production — ngay lúc compile.\n\n> Sau hai tuần quen dần, bạn sẽ viết code khác đi: hàm ngắn hơn, dữ liệu tách bạch hơn. Không hẳn vì Rust ép bạn, mà vì khi luật chơi rõ ràng thì tư duy tự nhiên gọn lại.",
        views: 2841,
        days_ago: 2,
    },
    SeedPost {
        title: "Tokio trong 15 phút: async/await không còn đáng sợ",
        category: "Rust",
        excerpt: "Runtime async phổ biến nhất của Rust giải quyết bài toán 10.000 kết nối đồng thời mà không cần 10.000 thread.",
        body: "Mỗi thread tốn khoảng **8MB stack**, còn một future chỉ tốn vài chục byte. Đó là lý do một server Tokio xử lý hàng chục nghìn kết nối đồng thời vẫn nhẹ tênh trên RAM 512MB.\n\n## Ba khái niệm cần nắm\n\n1. `task` — đơn vị chạy async, giao cho runtime bằng `tokio::spawn`\n2. `.await` — điểm nhường CPU cho task khác khi đang chờ I/O\n3. Runtime — bộ định lịch lo phần còn lại\n\n```rust\n#[tokio::main]\nasync fn main() {\n    let handle = tokio::spawn(async {\n        heavy_io_work().await\n    });\n\n    let result = handle.await.unwrap();\n}\n```\n\n## Cái bẫy kinh điển\n\nLưu ý duy nhất: *blocking trong async là tội lỗi*. Gọi `std::thread::sleep` hay đọc file đồng bộ trong task, cả runtime sẽ đứng hình:\n\n- `std::thread::sleep` → thay bằng `tokio::time::sleep`\n- `std::fs::read_to_string` → thay bằng `tokio::fs::read_to_string`\n\nCác crate async chuẩn đã lo phần đó cho bạn.",
        views: 1930,
        days_ago: 5,
    },
    SeedPost {
        title: "Cargo workspace: tách monolith thành các crate gọn gàng",
        category: "Rust",
        excerpt: "Một binary chính, vài thư viện nội bộ, build song song từng phần — workspace là cách tổ chức Rust project đúng chuẩn.",
        body: "Khi project lớn dần, mọi thứ nhồi vào một crate khiến compile chậm và ranh giới module mờ đi. Workspace cho phép tách thành `core`, `http`, `models`... mỗi crate một trách nhiệm.\n\n```toml\n[workspace]\nmembers = [\"crates/core\", \"crates/http\", \"crates/models\"]\n```\n\n## Lợi ích thật sự\n\nLợi ích lớn nhất *không phải* tốc độ build mà là **ranh giới phụ thuộc**: `core` không được phụ thuộc `http`, và compiler sẽ bắt lỗi phụ thuộc ngược thay vì reviewer phải gánh.\n\nCòn tốc độ? Build song song từng crate, cộng thêm cache `target/` dùng chung — lần rebuild chỉ dựng lại đúng phần thay đổi.\n\n> Dưới 5.000 dòng thì chưa cần workspace. Trên 20.000 dòng thì đã muộn.",
        views: 867,
        days_ago: 9,
    },
    SeedPost {
        title: "Zero-cost abstraction huyền thoại là gì?",
        category: "Rust",
        excerpt: "Iterator, closure, generic — tất cả biến mất sạch sẽ trong binary cuối. Đó không phải quảng cáo.",
        body: "Một chuỗi `map`, `filter`, `sum` viết bằng iterator Rust sinh ra assembly gần giống hệt vòng lặp `for` viết tay. Không boxing, không ảo hoá, không cấp phát ngầm.\n\n## Monomorphization là gì?\n\nGeneric được specialize cho từng kiểu cụ thể lúc compile:\n\n```rust\nfn max<T: Ord>(a: T, b: T) -> T {\n    if a > b { a } else { b }\n}\n\nlet x = max(1, 2);        // sinh ra max_i32\nlet y = max(1.5, 2.5);    // sinh ra max_f64\n```\n\nMọi lời gọi được resolve **tĩnh** — zero cost thật sự. Trait object (`Box<dyn Trait>`) mới có chi phí runtime vtable, và bạn phải tự chọn rõ ràng.\n\n> Từ đó suy ra một nguyên tắc vui: abstraction trong Rust không trả giá bằng hiệu năng, mà bằng **thời gian compile**. Đánh đổi công bằng.",
        views: 1502,
        days_ago: 12,
    },
    SeedPost {
        title: "Laravel for Rust: PHP hay Rust, nên chọn đâu?",
        category: "Laravel",
        excerpt: "Cùng một triết lý rapid application development, nhưng một bên 30 năm tuổi với ecosystem khổng lồ, một bên compile ra binary chạy 100ms lạnh.",
        body: "Laravel PHP thắng ở tốc độ ra sản phẩm: package cho mọi thứ, hiring dễ, docs dày cộp. Laravel for Rust thắng ở runtime: startup gần như tức thì, memory footprint nhỏ, và type system bắt bug sớm hơn nhiều.\n\n## Chọn theo bài toán\n\n| Bài toán | Nên chọn |\n| --- | --- |\n| CRUD nội bộ, MVP | PHP |\n| API throughput cao | Rust |\n| Serverless cold-start nhạy cảm | Rust |\n| Team đã viết Rust | Rust |\n\nĐiều thú vị nhất: hai bên chia sẻ **cùng vocabulary**. Route, migration, policy, queue — ai biết Laravel đều thấy quen mắt ngay. Thử so hai đoạn code tạo record:\n\n```rust\nlet post = create!(Post { user: &user, ..input }).await?;\n```\n\nĐọc lên nghe y hệt `Post::create()` bên PHP — nhưng có type check và không cần reflection.",
        views: 3208,
        days_ago: 1,
    },
    SeedPost {
        title: "Eloquent hay typed queries? So sánh model ở hai thế giới",
        category: "Laravel",
        excerpt: "Post::query().filter(Post::published_at.is_not_null()) — SQL nắm trong tay, type trong túi, lỗi runtime gần bằng 0.",
        body: "Eloquent linh hoạt đến mức đôi khi quá đà: relation lazy-load bất ngờ, N+1 query ẩn sau một dòng code tưởng vô hại.\n\nBên Rust, mọi query là một **biểu thức typed**:\n\n```rust\nlet posts = Post::query()\n    .filter(Post::published_at.is_not_null())\n    .with(Post::user)\n    .order_by(Post::created_at.desc())\n    .paginate(10)\n    .await?;\n```\n\nSo sánh cột với giá trị sai kiểu sẽ **không compile**. Eager load phải khai báo rõ bằng `with`. Không có magic, nhưng cũng không có bất ngờ.\n\n> Cá nhân tôi nhớ nhất cảm giác refactor: đổi tên cột, compiler liệt kê chính xác 27 chỗ cần sửa. Với PHP, con số đó do QA đếm.",
        views: 1184,
        days_ago: 7,
    },
    SeedPost {
        title: "Inertia v3 + React: SPA mà không cần viết API",
        category: "Frontend",
        excerpt: "Controller trả về Inertia response thay vì JSON, React nhận props có type — hết công đoạn nối dây giữa hai thế giới.",
        body: "Mô hình kinh điển: backend viết REST, frontend viết `fetch` + state + type duplicate. Mọi thay đổi API là một phiên đồng bộ thủ công giữa hai team.\n\n## Inertia cắt lớp API nội bộ\n\nHandler Rust render trang kèm props, React component nhận props đó:\n\n```rust\npub async fn index() -> laravel::Result<Page> {\n    let posts = Post::query().with(Post::user).get().await?;\n\n    Ok(inertia::render(\"Posts/Index\", props! { posts }))\n}\n```\n\n- Route là route **thật** của server — back button, refresh hoạt động đúng\n- SSR vẫn chạy được cho SEO\n- Props có type hai đầu, đổi schema là compiler báo\n\nĐổi lại, frontend và backend gắn chặt hơn — chia team độc lập kiểu microservice sẽ gò bó. Với product team làm dashboard, đây là mức độ trừu tượng **đúng**.",
        views: 2417,
        days_ago: 3,
    },
    SeedPost {
        title: "Queue và job: xử lý việc nặng ngầm không giết request",
        category: "Laravel",
        excerpt: "Gửi mail, resize ảnh, gọi webhook bên ngoài — tất cả đẩy vào queue để request luôn trả lời dưới 100ms.",
        body: "Người dùng bấm *Đặt hàng* và chờ 8 giây chỉ để hệ thống gửi email xác nhận qua SMTP chậm? Đó là request đang làm việc của queue.\n\n## Pattern chuẩn\n\n1. Handler dispatch job — xong ngay trong vài ms\n2. Worker `queue:work` chạy ngầm, lấy job từ database/redis\n3. Job fail → retry tự động với backoff, fail hẳn thì vào `failed_jobs`\n\n```rust\n#[job]\npub struct SendOrderConfirmation { order_id: i64 }\n\nimpl ShouldQueue for SendOrderConfirmation {\n    async fn handle(&self, mail: &mut Mailer) -> laravel::Result<()> {\n        mail.to(...).send(OrderConfirmed::new(self.order_id)).await\n    }\n}\n```\n\n> Quy tắc vàng: bất cứ thứ gì chờ mạng ngoài hay tốn quá 200ms CPU đều là ứng cử viên cho queue. Request của bạn chỉ nên làm việc *có người dùng chờ xem*.",
        views: 945,
        days_ago: 15,
    },
    SeedPost {
        title: "Tailwind CSS v4: engine mới nhanh gấp nhiều lần",
        category: "Frontend",
        excerpt: "Viết lại bằng Rust, không cần config file, theme bằng CSS variables — v4 là bản nâng cấp lớn nhất từ khi Tailwind ra đời.",
        body: "Tailwind v3 cần `postcss.config` và `tailwind.config.js` với content array dài dòng. v4 chỉ cần **một dòng**:\n\n```css\n@import 'tailwindcss';\n```\n\nEngine tự scan source, không cần khai báo content.\n\n## Theme bằng CSS variables\n\n```css\n@theme {\n    --color-brand-500: #f53003;\n    --font-sans: 'Inter', sans-serif;\n}\n```\n\nĐịnh nghĩa `--color-brand-500` là bạn có ngay `bg-brand-500`, `text-brand-500`... không cần restart dev server.\n\nCái giá phải trả: một số plugin cũ chưa kịp cập nhật, và team quen utility mới (`size-4`, `shrink-0`) cần vài ngày làm quen. **Đáng giá**.",
        views: 1733,
        days_ago: 4,
    },
    SeedPost {
        title: "React 19: Actions và useOptimistic thay đổi cách viết form",
        category: "Frontend",
        excerpt: "useTransition lên form, pending state tự động, optimistic update một dòng — code mutate giảm một nửa.",
        body: "Form submission từ lâu là mảnh đất boilerplate: `e.preventDefault`, `setLoading`, `try/catch`, `setSuccess`, reset form. Actions gộp tất cả vào **một hàm async**.\n\n## Optimistic update\n\n```tsx\nconst [comments, addOptimistic] = useOptimistic(\n    comments,\n    (current, newComment) => [...current, newComment],\n);\n```\n\nDanh sách comment thêm mới **tức thì** dù server chưa trả lời — tự rollback nếu fail. Người dùng cảm giác app chạy như gió.\n\nKết hợp với `<Form>` của Inertia, trải nghiệm viết CRUD gọn đến mức đôi khi tôi phải đọc lại code để tin là đã xong phần validate rồi.",
        views: 1288,
        days_ago: 8,
    },
    SeedPost {
        title: "TypeScript strict mode: đúng từ dòng đầu tiên",
        category: "Frontend",
        excerpt: "Bật strict: true không làm code khó hơn — nó làm bug khó tồn tại hơn.",
        body: "`strictNullChecks` là người hùng thầm lặng: một nửa runtime error của web app là null/undefined truy cập lúc sai thời điểm, và strict mode xoá sạch lớp lỗi đó **lúc compile**.\n\n## Ba cài đặt đáng giá nhất\n\n- `strict: true` — gói luôn strictNullChecks + noImplicitAny\n- `noUncheckedIndexedAccess` — `arr[0]` trả `T | undefined` như nó vốn là\n- `exactOptionalPropertyTypes` — phân biệt `undefined` và *không truyền*\n\n```ts\ninterface User {\n    id: number;\n    name: string;\n    email?: string; // string | undefined — nhưng phải truyền chủ ý\n}\n```\n\n> Lời khuyên thực tế: bật strict ngay ở commit đầu tiên. Bật muộn đồng nghĩa với đợt refactor khổng lồ chôn vùi cả tuần sprint.",
        views: 761,
        days_ago: 18,
    },
    SeedPost {
        title: "SSR vs CSR: khi nào cần render phía server?",
        category: "Frontend",
        excerpt: "CSR cho dashboard nội bộ, SSR cho trang public cần SEO và first paint nhanh — chọn theo người dùng, không theo trend.",
        body: "SPA thuần gửi HTML rỗng rồi chờ bundle JS tải xong mới render. Với người dùng mạng yếu hoặc máy chậm, màn hình trắng đó là **mỗi giây thật**.\n\n## So sánh nhanh\n\n| Tiêu chí | CSR | SSR |\n| --- | --- | --- |\n| First paint | Chậm (chờ JS) | Nhanh (HTML sẵn) |\n| SEO | Kém | Tốt |\n| Chi phí server | Thấp | Cao hơn (CPU render) |\n| Cần Node runtime | Không | Có |\n\nSSR render HTML hoàn chỉnh trên server: trình duyệt và bot nhận content ngay, JS *hydrate* sau để trang tương tác.\n\n> Quy tắc chọn nhanh: trang cần Google index hay preview chia sẻ đẹp → SSR. Công cụ nội bộ sau login → CSR đủ xài. Ở giữa → bật SSR kèm fallback CSR như Inertia đang làm.",
        views: 2059,
        days_ago: 6,
    },
    SeedPost {
        title: "Docker multi-stage build cho Rust: image từ 2GB xuống 90MB",
        category: "DevOps",
        excerpt: "Builder stage mang full toolchain 2GB, runtime chỉ giữ binary — khách hàng không cần cargo để chạy app của bạn.",
        body: "Stage 1: image rust đầy đủ + `cargo build --release`. Stage 2: `debian slim` hoặc distroless, chỉ `COPY` binary. Toolchain compile không bao giờ đặt chân vào image chạy production.\n\n## Dockerfile rút gọn\n\n```dockerfile\nFROM rust:1 AS builder\nCOPY . .\nRUN cargo build --release\n\nFROM debian:bookworm-slim\nCOPY --from=builder /app/target/release/app /usr/local/bin/app\n```\n\n## Cache mount cho build nhanh\n\n```dockerfile\nRUN --mount=type=cache,target=/app/target \\\n    cargo build --release\n```\n\nDependency không đổi không phải build lại — thời gian build từ 15 phút xuống **90 giây**.\n\nBinary Rust chỉ động tới glibc nên runtime image nhẹ bất ngờ. Thêm mimalloc static link, bạn có binary gần như tự chứa hoàn toàn.",
        views: 3126,
        days_ago: 10,
    },
    SeedPost {
        title: "docker compose healthcheck: dependency đúng nghĩa",
        category: "DevOps",
        excerpt: "depends_on chưa đủ — app chỉ nên khởi động khi database thật sự sẵn sàng nhận query, và healthcheck là cách nói điều đó.",
        body: "Container postgres `started` chưa đồng nghĩa postgres `ready`. Khoảng 2-3 giây init đầu tiên, mọi kết nối đều bị từ chối — và app của bạn crash ngay vòng đầu.\n\n## Ba điều kiện đủ của một deploy sạch\n\n```yaml\nservices:\n  migrate:\n    depends_on:\n      postgres:\n        condition: service_healthy\n\n  app:\n    depends_on:\n      migrate:\n        condition: service_completed_successfully\n```\n\n1. `healthcheck` với `pg_isready` biến trạng thái container thành tín hiệu **thật**\n2. App chờ `service_healthy` — DB nhận query được mới chạy migrate\n3. App chờ migrate `service_completed_successfully` — schema xong mới serve\n\n> Deploy script giờ chỉ là `docker compose up -d`. Mọi thứ tự sắp xếp thứ tự đúng.",
        views: 1122,
        days_ago: 13,
    },
    SeedPost {
        title: "Postgres 18 có gì mới cho developer?",
        category: "DevOps",
        excerpt: "Asynchronous I/O mặc định, EXPLAIN rõ hơn, virtual generated columns — nâng cấp miễn phí đáng tiền.",
        body: "Bản 18 là release đầu tiên bật **asynchronous I/O mặc định** cho đọc dữ liệu — benchmark cộng đồng ghi nhận cải thiện rõ ở workload đọc nặng, đặc biệt trên storage nhanh.\n\n## Điểm đáng chú ý\n\n- Asynchronous I/O mặc định cho seq scan và vacuum\n- `EXPLAIN` hiển thị filter ẩn minh bạch hơn\n- Virtual generated columns — tính toán lúc đọc thay vì lưu cột vật lý\n\nVới app thường ngày, các cải tiến planner nhỏ nhưng cộng dồn đáng kể: ước lượng chính xác hơn, plan tốt hơn.\n\n> Về lộ trình nâng cấp thì vẫn đơn giản: dump/restore cho major version, hoặc logical replication nếu cần downtime gần bằng không.",
        views: 984,
        days_ago: 20,
    },
    SeedPost {
        title: "Redis làm cache: 3 pattern nên thuộc lòng",
        category: "DevOps",
        excerpt: "Cache-aside, write-through, TTL jitter — 90% bài toán cache của bạn nằm gọn trong ba pattern này.",
        body: "**Cache-aside** là mặc định: đọc cache, miss thì query DB rồi ghi lại kèm TTL. Đơn giản, hiệu quả, nhưng chu kỳ miss có thể dồn cục khi cache lạnh.\n\n## Ba pattern\n\n1. **Cache-aside** — app tự quản lý cache, dễ nhất\n2. **Write-through** — ghi song song DB + cache, dữ liệu luôn tươi nhưng write chậm hơn\n3. **TTL jitter** — cộng thêm vài giây ngẫu nhiên cho từng key\n\nChi tiết ít ai nói về TTL jitter: tránh cả nghìn key **cùng expire một khoảnh khắc**, đánh sập DB trong một cú cache stampede:\n\n```rust\nlet ttl = 300.seconds() + rand::random_range(0..15).seconds();\n```\n\nChọn khi stale data tốn kém hơn write latency → write-through. Còn lại → cache-aside + jitter là đủ xài.",
        views: 1671,
        days_ago: 16,
    },
    SeedPost {
        title: "mimalloc: đổi allocator, tăng throughput 15%",
        category: "Rust",
        excerpt: "Server workload phân bổ struct nhỏ liên tục — mặc định malloc vật lộn, mimalloc sinh ra để dành cho chính cuộc chiến đó.",
        body: "Web server phân bổ hàng triệu struct nhỏ mỗi giây: request header, string tạm, buffer JSON. Allocator hệ thống tuyệt vời cho việc chung, nhưng mimalloc chuyên hoá cho workload **đa luồng** kiểu này.\n\n## Tích hợp bằng ba dòng\n\n```rust\nuse mimalloc::MiMalloc;\n\n#[global_allocator]\nstatic GLOBAL: MiMalloc = MiMalloc;\n```\n\nKhông đổi code, không đổi logic, không đổi config.\n\nKết quả tùy workload — 0% trên app CPU-bound, nhưng **10-20% trên server I/O dày** là chuyện có thật. Đo đạc trước, nhưng thử cũng chỉ tốn 5 phút.",
        views: 735,
        days_ago: 22,
    },
    SeedPost {
        title: "Policy-based authorization: 403 hay 404?",
        category: "Laravel",
        excerpt: "Bài toán cross-tenant: trả 403 là tiết lộ tài nguyên tồn tại. Đôi khi làm ngơ khéo léo còn an toàn hơn.",
        body: "User A request `/posts/42` của user B. Trả **403**: bạn vừa xác nhận với A rằng post 42 tồn tại và anh ta không có quyền. Trả **404**: A không biết gì thêm.\n\n```rust\n#[policy]\nimpl PostPolicy {\n    pub fn view(user: Option<&User>, post: &Post) -> Access {\n        if post.published_at.is_some() {\n            return Access::allow();\n        }\n\n        match user.is_some_and(|u| u.id == post.user_id) {\n            true => Access::allow(),\n            false => Access::deny_as_not_found(),\n        }\n    }\n}\n```\n\n`deny_as_not_found()` trả 404 thay vì 403 — **một dòng code, cả một quyết định bảo mật**. Áp dụng khi việc lộ sự tồn tại của record là nhạy cảm: hoá đơn, tài liệu nội bộ, workspace multi-tenant.\n\n> Ngược lại, giao diện quản trị nội bộ nên trả 403 kèm lý do — admin cần biết để xử lý. Chọn theo *người đọc response*, không theo công thức.",
        views: 1420,
        days_ago: 11,
    },
    SeedPost {
        title: "Vite Plus: một công cụ build cho cả JS, TS và WGSL",
        category: "Frontend",
        excerpt: "Lint, format, typecheck, build JS/CSS, và giờ cả shader WGSL — một binary lo hết thay cho ba chuỗi tool.",
        body: "Trước đây một frontend project cần: `vite build`, `eslint`, `prettier`, `tsc --noEmit` — và configure ba thứ riêng biệt. Vite Plus gộp thành **một lệnh** `vp` với config chung.\n\n## Một lệnh cho tất cả\n\n```sh\nvp dev        # dev server + hot reload\nvp build      # build production\nvp check      # lint + format + typecheck một lượt\nvp check --fix # sửa luôn những gì sửa được\n```\n\nĐiểm thú vị cho dự án đồ hoạ: **plugin WGSL** cho shader WebGPU vào cùng pipeline — đổi shader là hot reload như đổi JSX.\n\nCI chỉ còn một bước thay vì ba job, và developer không cãi nhau về prettier config nữa.",
        views: 659,
        days_ago: 25,
    },
    SeedPost {
        title: "Graceful shutdown: SIGTERM không phải là kẻ thù",
        category: "DevOps",
        excerpt: "Stop container không đồng nghĩa giết process — cho app vài giây xong việc đang dở là khác biệt giữa deploy an toàn và mất dữ liệu.",
        body: "`docker stop` gửi **SIGTERM**, chờ 10 giây, rồi mới SIGKILL. App biết đón SIGTERM sẽ:\n\n1. Ngừng nhận kết nối mới\n2. Cho request đang chạy hoàn tất\n3. Flush log, đóng connection pool\n4. Thoát sạch trước khi bị SIGKILL\n\n## Cấu hình đúng\n\nShutdown timeout của app phải **ngắn hơn** kill grace period của process manager:\n\n```ini\nSERVER_SHUTDOWN_TIMEOUT=20\ndocker stop -t 30 my-app\n```\n\n> Kiểm chứng đơn giản: đang curl một endpoint chậm, `docker restart` app — curl nên trả về response đầy đủ chứ không phải connection reset. Nếu reset, bạn đang deploy kiểu *đốt nhà*.",
        views: 1105,
        days_ago: 30,
    },
];

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    let taylor = create!(User::factory() {
        name: "Test User",
        email: "test@example.com",
    })
    .await?;

    let linh = create!(User::factory() {
        name: "Linh Nguyễn",
        email: "linh@example.com",
    })
    .await?;

    for (index, seed) in POSTS.iter().enumerate() {
        let author = if index % 3 == 0 { &linh } else { &taylor };

        create!(Post::factory() {
            user: author,
            title: seed.title,
            slug: slugify(seed.title),
            category: seed.category,
            excerpt: seed.excerpt,
            body: seed.body,
            views: seed.views,
            published_at: laravel::now().minus(seed.days_ago.days()),
        })
        .await?;
    }

    Ok(())
}
