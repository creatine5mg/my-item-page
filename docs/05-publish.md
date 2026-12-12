# 5. Publish

- Repo: https://github.com/creatine5mg/my-item-page (public)
- Live: https://creatine5mg.github.io/my-item-page/

How it deploys: `.github/workflows/deploy.yml` runs on every push to `main`: `npm ci`, `bash tests/check.sh`, then `npm run build` with `BASE_PATH=/my-item-page` (Next.js static export to `out/`), and publishes `out/` to GitHub Pages. One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

v1 (plain HTML) is in the git history at commit `20c5083`.
