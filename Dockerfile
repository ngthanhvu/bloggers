# syntax=docker/dockerfile:1

FROM node:24-alpine AS frontend
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json vite.config.ts ./
COPY resources resources
COPY public public
RUN npm run build:ssr && npm prune --omit=dev

FROM rust:1-bookworm AS builder
WORKDIR /app
COPY Cargo.toml Cargo.lock build.rs ./
COPY src src
COPY database database
RUN --mount=type=cache,target=/usr/local/cargo/registry \
    --mount=type=cache,target=/app/target \
    cargo build --release --locked \
    && cp target/release/laravel-rust /usr/local/bin/laravel-rust

FROM node:24-bookworm-slim AS runtime
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --system --create-home app
WORKDIR /app
COPY --from=builder /usr/local/bin/laravel-rust /usr/local/bin/laravel-rust
COPY --from=frontend --chown=app:app /app/package.json package.json
COPY --from=frontend --chown=app:app /app/node_modules node_modules
COPY --chown=app:app public public
COPY --from=frontend --chown=app:app /app/public/build public/build
COPY --from=frontend --chown=app:app /app/bootstrap/ssr bootstrap/ssr
COPY --chown=app:app resources/views resources/views
RUN mkdir -p storage/app storage/logs && chown -R app:app storage
USER app
ENV SERVER_HOST=0.0.0.0 \
    SERVER_PORT=8000
EXPOSE 8000
ENTRYPOINT ["/usr/local/bin/laravel-rust"]
