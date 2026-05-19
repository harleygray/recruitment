# Fly.io deploy checklist for recruitment

## Prerequisites (one-time)
- [ ] Install flyctl: `curl -L https://fly.io/install.sh | sh`
- [ ] `fly auth login`

## First-time setup
- [ ] `fly launch --no-deploy --copy-config --name recruitment --region syd`
      (When prompted "Would you like to copy its configuration to the new app?", answer **Yes**.)
- [ ] `fly postgres attach civic-forum-db --app recruitment --database-name recruitment_prod`
      (Auto-injects `DATABASE_URL` as a Fly secret.)
- [ ] `fly secrets set SECRET_KEY_BASE=$(mix phx.gen.secret) --app recruitment`

## GitHub Actions (for auto-deploy on push to main)
- [ ] `fly tokens create deploy -x 999999h` — copy the token
- [ ] In GitHub repo settings → Secrets and variables → Actions, add:
      - `FLY_API_TOKEN` = (token from above)
- [ ] Push to `main` to trigger the first deploy.

## First deploy (manual)
- [ ] `fly deploy`
- [ ] `fly logs --app recruitment` to watch the boot
- [ ] `fly open --app recruitment` to view in browser

## Update PHX_HOST
Once you have a real domain:
- [ ] Edit `fly.toml` → `[env] PHX_HOST = '<yourdomain.com>'`
- [ ] `fly deploy`

## Domain (optional)
- [ ] `fly certs create <yourdomain.com> --app recruitment`
- [ ] Point DNS A/AAAA records at Fly's IPs: `fly ips list --app recruitment`
