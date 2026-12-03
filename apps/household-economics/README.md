# Household economics

Deployment of Household economics **v1.x.x** using Docker.

> [!NOTE]
> The application is publicly available online.

## Deployment

Place the configuration files in `/srv/peka/apps/household-economics` and clone the application:

```bash
git clone https://github.com/Rizquez/household-economics.git source
```

Create three environment files in this directory **only on the server**:

- `.env`: Defines `POSTGRES_DB`, `POSTGRES_USER` and `POSTGRES_PASSWORD` for PostgreSQL administration and Docker Compose variable interpolation.
- `.env.backend`: Defines `POSTGRES_URI` using the restricted `household_economics_app` role, alongside the required Clerk, EmailJS and trusted proxy settings.
- `.env.migrate`: Defines `POSTGRES_URI` using the administrative `household_economics` role for Alembic migrations.

Generate separate passwords for the administrative and application roles:

```bash
openssl rand -hex 24
```

> [!IMPORTANT]
> Keep environment files out of version control and restrict their permissions to `600`.
>
> The backend receives `ENVIRONMENT=SERVER` from Docker Compose.
>
> The `.dockerignore` file must be placed inside the `source/` directory.

```bash
chmod 600 .env .env.backend .env.migrate
```

### Initial installation

Validate the configuration and start PostgreSQL:

```bash
sudo docker compose config --quiet
sudo docker compose build backend
sudo docker compose up -d --wait postgres
```

Create the restricted PostgreSQL role:

```bash
sudo docker compose exec postgres psql -U household_economics -d household_economics
```

Execute in `psql`:

```sql
CREATE ROLE household_economics_app
WITH LOGIN
NOSUPERUSER
NOCREATEDB
NOCREATEROLE
NOREPLICATION
NOBYPASSRLS;
```

Set its password interactively:

```text
\password household_economics_app
```

Grant access to existing application objects and configure privileges for future migrations:

```sql
GRANT CONNECT ON DATABASE household_economics
TO household_economics_app;

GRANT USAGE ON SCHEMA public
TO household_economics_app;

GRANT SELECT, INSERT, UPDATE, DELETE
ON ALL TABLES IN SCHEMA public
TO household_economics_app;

GRANT USAGE, SELECT
ON ALL SEQUENCES IN SCHEMA public
TO household_economics_app;

ALTER DEFAULT PRIVILEGES
FOR ROLE household_economics
IN SCHEMA public
GRANT SELECT, INSERT, UPDATE, DELETE
ON TABLES TO household_economics_app;

ALTER DEFAULT PRIVILEGES
FOR ROLE household_economics
IN SCHEMA public
GRANT USAGE, SELECT
ON SEQUENCES TO household_economics_app;
```

Exit PostgreSQL:

```text
\q
```

Ensure `.env.backend` contains the restricted role's credentials and `.env.migrate` contains the administrative connection.

Apply migrations and start the backend:

```bash
sudo docker compose run --rm migrate alembic upgrade head
sudo docker compose up -d backend
sudo docker compose ps
curl -i http://127.0.0.1:8080/
```

> [!NOTE]
> The expected response from the health endpoint is HTTP 204.

## Update

Update the application code in `source/`, rebuild the image, apply pending migrations and recreate the backend:

```bash
sudo docker compose build backend
sudo docker compose run --rm migrate alembic upgrade head
sudo docker compose up -d --no-deps backend
sudo docker compose ps
```

> [!IMPORTANT]
> Do not run concurrent migrations.

> [!WARNING]
> Do not use `docker compose down -v`, because it deletes the persistent data.

## Access

FastAPI is exposed on `127.0.0.1:8080` and PostgreSQL on `127.0.0.1:5433`, both bound exclusively to the server's loopback interface.

The API is made publicly accessible through Cloudflare Tunnel. PostgreSQL is not exposed directly to external networks.

> [!IMPORTANT]
> Do not configure Funnel or open any ports on the router.
