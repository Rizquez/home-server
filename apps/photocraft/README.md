# PhotoCraft

Deployment of PhotoCraft Web **v0.23.1** using Nginx and Docker.

> [!NOTE]
> The application is served privately via Tailscale.

## Deployment

Place the configuration files in `/srv/peka/apps/photocraft` and run:

```bash
cd /srv/peka/apps/photocraft
sudo docker compose build
sudo docker compose up -d
sudo docker compose ps
curl -I http://127.0.0.1:8766/
```

> [!NOTE]
> The image downloads the official web distribution during the build.

### Private access

```bash
sudo tailscale serve --bg --set-path=/photocraft 8766
sudo tailscale serve status
```

> [!NOTE]
> The trailing slash (`/`) is required for the browser to correctly resolve the application's resources.

> [!WARNING]
> The Docker port is bound to `127.0.0.1`; you should not open any ports on the router or enable `Tailscale Funnel`.

## Files

Documents are opened on the user's computer. In the web version, saving or exporting generates a download; it does not directly overwrite the original file.

## Packaging note

In version **v0.23.1**, the Dockerfile also copies the `snippets/` resources into the `app/` directory so that the application can find them. It does not modify the PhotoCraft code.

## References

- https://photocraft.im/download/web
- https://github.com/storytold/photocraft/blob/main/packaging/web/README.md

