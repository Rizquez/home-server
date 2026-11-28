FROM alpine:3.22 AS assets
ARG PHOTOCRAFT_VERSION=0.23.1
RUN apk add --no-cache ca-certificates curl unzip
RUN set -eux; \
    curl --fail --location --retry 3 \
      "https://github.com/storytold/photocraft/releases/download/v${PHOTOCRAFT_VERSION}/photocraft-web-${PHOTOCRAFT_VERSION}.zip" \
      -o /tmp/photocraft.zip; \
    mkdir -p /tmp/unpacked /site; \
    unzip -q /tmp/photocraft.zip -d /tmp/unpacked; \
    test -f "/tmp/unpacked/photocraft-web-${PHOTOCRAFT_VERSION}/index.html"; \
    cp -a "/tmp/unpacked/photocraft-web-${PHOTOCRAFT_VERSION}/." /site/; \
    if [ -d /site/snippets ]; then mkdir -p /site/app/snippets; cp -a /site/snippets/. /site/app/snippets/; fi; \
    test -f /site/app/photocraft-web.js; \
    test -f /site/app/parts.txt

FROM nginx:1.28-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=assets /site/ /usr/share/nginx/html/
