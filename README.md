# GMask Website

A multi-page marketing site for **GMask**, a fictitious company that sells protective masks. Built with plain HTML, CSS, and JavaScript — no build step required — and ready to host for free on GitHub Pages.

> **Note:** GMask is a fictitious company created for demonstration purposes only. The products are not real and no medical claims are made.

## Pages

- `index.html` — Home (hero, value props, stats, CTA)
- `products.html` — Product lineup (Everyday, Pro, Active)
- `about.html` — Company story and values
- `contact.html` — Contact form (demo) and details

## Shared assets

- `style.css` — Modern, bold dark theme with responsive layout
- `main.js` — Mobile nav, scroll reveal animations, footer year, demo form handling
- `.nojekyll` — Tells GitHub Pages to serve files as-is (no Jekyll processing)

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
# Python
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

From this folder:

```bash
git init
git add .
git commit -m "Initial GMask website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, select the `main` branch and the `/ (root)` folder, and save. Your site will be live at:

```
https://<your-username>.github.io/<your-repo>/
```

Because the site uses relative links, it works both at a repo subpath and at a custom domain without changes.
