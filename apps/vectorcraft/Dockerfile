FROM alpine:3.23 AS assets
ARG VECTORCRAFT_VERSION=0.24.1
RUN apk add --no-cache ca-certificates curl unzip
RUN set -eux; \
    curl --fail --location --retry 3 \
      "https://github.com/storytold/vectorcraft/releases/download/v${VECTORCRAFT_VERSION}/vectorcraft-web-${VECTORCRAFT_VERSION}.zip" \
      --output /tmp/vectorcraft.zip; \
    echo 'de31befd175476f252e3563b4b1fdc6c887d5842b33fb7d1f5fdf007dc7633aa  /tmp/vectorcraft.zip' | sha256sum -c -; \
    mkdir -p /tmp/unpacked /site; \
    unzip -q /tmp/vectorcraft.zip -d /tmp/unpacked; \
    test -f "/tmp/unpacked/vectorcraft-web-${VECTORCRAFT_VERSION}/index.html"; \
    cp -a "/tmp/unpacked/vectorcraft-web-${VECTORCRAFT_VERSION}/." /site/

FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=assets /site/ /usr/share/nginx/html/
