# Household economics

Deployment of Household economics **v1.x.x** using Docker.

> [!NOTE]
> The application is publicly available online.

## Deployment

Place the configuration files in `/srv/peka/apps/household-economics` and run:

```bash
git clone https://github.com/Rizquez/household-economics.git source
```

Create the `.env` file in this directory **only on the server** (for example, by transferring it from your computer). You must define `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, and the existing Clerk and EmailJS variables. Compose creates `POSTGRES_URI` from the PostgreSQL variables and sets `ENVIRONMENT=SERVER`; you do not need to duplicate these in `.env`.

Use a locally generated hexadecimal password that does not contain any characters that require URI encoding in PostgreSQL:

```bash
openssl rand -hex 24
```

Restrict access to the file:

```bash
chmod 600 .env
```

Initial installation (empty base):

```bash
sudo docker compose config --quiet
sudo docker compose build backend
sudo docker compose up -d --wait postgres
sudo docker compose run --rm --no-deps --workdir /app/database backend alembic upgrade head
sudo docker compose up -d backend
sudo docker compose ps
curl -i http://127.0.0.1:8080/
```

> [!NOTE]
> The expected response from the health endpoint is HTTP 204.

## Update

Update the code in `source/`, rebuild the image, run any pending migrations, and then recreate the backend. 

> [!IMPORTANT]
> Do not run concurrent migrations. 

> [!WARNING]
> Do not use `docker compose down -v`, because it deletes the persistent data.

## Access

FastAPI listens on `127.0.0.1:8080` on the host, and PostgreSQL does not listen on any ports. The API will be made publicly accessible via Cloudflare Tunnel.

> [!IMPORTANT]
> Do not configure Funnel or open any ports on the router.
