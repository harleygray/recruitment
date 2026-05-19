# Setup checklist for recruitment

The scaffolder has done everything it can without seeing your secrets or
committing your code. Run the following yourself:

## 1. Review and commit

- [ ] `git status` — eyeball the scaffold output
- [ ] `git add -A`
- [ ] `git commit -m "Initial scaffold"`
- [ ] `git push -u origin main` — remote is wired to https://github.com/harleygray/recruitment

## 2. Database

Dev/test credentials are already wired into `config/dev.exs` and `config/test.exs`
(`harley` / `CivicForum2025!` against your local Postgres). Just:

- [ ] `mix ecto.create`
- [ ] `mix ecto.migrate`

If you get `FATAL 28P01 (invalid_password)`: your local Postgres role doesn't
match. Either create the `harley` role (`createuser -s harley -P` and use the
password above) or hand-edit the credentials in `config/dev.exs`.

## 3. Run it

- [ ] `mix phx.server` — boots on http://localhost:4258
- [ ] First run uses Vite watch-build mode (two parallel Vite processes).
      Set `VITE_DEV=1` if you want HMR instead.

## 4. Auth — superuser admin view (TODO)

`phx.gen.auth` is wired with magic-link / token-based login. No email is sent —
`UserNotifier` logs the URL to the server console instead. The proper delivery
mechanism is a superuser admin view that:

- Lists users and their pending tokens
- Exposes a "Generate login link" button per user (calls `Accounts.generate_user_session_token/1`)
- Displays the resulting `/users/log-in/:token` URL for the superuser to copy/paste

Until that view is built, you can copy login links from the server console log:

```
[UserNotifier] Magic link for user@example.com: http://localhost:4258/users/log-in/TOKEN
```

A `superuser` role + admin scope will need to be added to the `Accounts` context
before building the admin view.

## 5. Deploy (Fly.io)

See `FLY_DEPLOY.md` (written by /fly-deploy skill).
