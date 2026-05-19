# Fly.io deploy checklist for recruitment

## Prerequisites (one-time)
- [ ] Install flyctl: `curl -L https://fly.io/install.sh | sh`
- [ ] `fly auth login`

## First-time setup

> **Note:** `civic-forum-db` is an unmanaged Fly Postgres cluster. Do NOT use
> `fly launch` — it will prompt you to create a managed Postgres instead.
> The Fly app name is `la-recruitment` (plain `recruitment` is taken globally).

- [ ] `fly apps create la-recruitment --org personal`
- [ ] `fly postgres attach civic-forum-db --app la-recruitment --database-name la_recruitment_prod`
      (Auto-injects `DATABASE_URL` as a Fly secret.)
- [ ] `fly secrets set SECRET_KEY_BASE=$(mix phx.gen.secret) --app la-recruitment`

## GitHub Actions (for auto-deploy on push to main)
- [ ] `fly tokens create deploy -x 999999h` — copy the token
- [ ] In GitHub repo settings → Secrets and variables → Actions, add:
      - `FLY_API_TOKEN` = (token from above)
- [ ] Push to `main` to trigger the first deploy.

## First deploy (manual)
- [ ] `fly deploy`
- [ ] `fly logs --app la-recruitment` to watch the boot
- [ ] `fly open --app la-recruitment` to view in browser

## Update PHX_HOST
Once you have a real domain:
- [ ] Edit `fly.toml` → `[env] PHX_HOST = '<yourdomain.com>'`
- [ ] `fly deploy`

## Domain (optional)
- [ ] `fly certs create <yourdomain.com> --app la-recruitment`
- [ ] Point DNS A/AAAA records at Fly's IPs: `fly ips list --app la-recruitment`
