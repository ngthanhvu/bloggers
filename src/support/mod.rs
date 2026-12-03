use laravel::prelude::*;

/// Bỏ dấu tiếng Việt và tạo slug an toàn cho URL: "Chào mừng các bạn" -> "chao-mung-cac-ban".
pub fn slugify(text: &str) -> String {
    text.ascii().slug()
}
