# VectorCraft

Deployment of VectorCraft Web **v0.24.1** using Nginx and Docker. 

> [!NOTE]
> The application is served privately via Tailscale.

## Deployment

Place the configuration files in `/srv/peka/apps/vectorcraft` and run:

```bash
cd /srv/peka/apps/vectorcraft
sudo docker compose build
sudo docker compose up -d
sudo docker compose ps
curl -I http://127.0.0.1:8765/
```

> [!NOTE]
> The image downloads the official web distribution during the build.

### Private access

```bash
sudo tailscale serve --bg --set-path=/vectorcraft 8765
sudo tailscale serve status
```

> [!NOTE]
> The trailing slash (`/`) is required for the browser to correctly resolve the application's resources.

> [!WARNING]
> The Docker port is bound to `127.0.0.1`; you should not open any ports on the router or enable `Tailscale Funnel`.

## Files

Documents are opened on the user's computer. In the web version, saving or exporting generates a download; it does not directly overwrite the original file.

## References

- https://github.com/storytold/vectorcraft
- https://github.com/storytold/vectorcraft/blob/main/packaging/web/README.md
- https://tailscale.com/docs/features/tailscale-serve
