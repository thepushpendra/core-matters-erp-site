# JewelDesk — marketing website

Static, single-page marketing site for JewelDesk. No build step required.

## Files

- `index.html` — content and structure
- `styles.css` — styles (responsive, accessible)
- `script.js` — small enhancements (mobile nav, year, optional download override)
- `favicon.svg` — icon

## Run locally

Open `website/index.html` in a browser, or serve the folder:

```bash
npx serve website
# or
python3 -m http.server 8080 --directory website
```

## Update the download link (important)

The download buttons point to the official installer asset (direct `.exe` download) for the current release:

```
https://github.com/thepushpendra/core-matters-erp-site/releases/download/v0.1.6/JewelDesk-0.1.6-x64-Setup.exe
```

The source repository (`JewelDesk`) is private, so the public installer
must be uploaded as a release asset on `core-matters-erp-site`. Keep both the
asset name (`JewelDesk-<version>-x64-Setup.exe`, produced by `electron-builder.yml`)
and the tag (`v<version>`) in step with `APP_VERSION` in `src/config/version.ts`.

The “View all releases” link points to the releases page.

When you publish a new installer, update the `href` on every element marked with `data-download-link` in `index.html` (and the visible URL text in the requirements card) to the new release asset URL, for example:

```
https://github.com/thepushpendra/core-matters-erp-site/releases/download/v0.1.6/JewelDesk-0.1.6-x64-Setup.exe
```

You can also test an override without editing files:

```
index.html?download=https://github.com/thepushpendra/core-matters-erp-site/releases/download/v0.1.6/JewelDesk-0.1.6-x64-Setup.exe
```

(Only `https:` URLs are accepted.)

## Update the support contact

Replace `support@corematters.in` in `index.html` with your real support email or phone/WhatsApp link.

## Deploy

Upload the `website/` folder contents to any static host (GitHub Pages, Netlify, Vercel static, Cloudflare Pages, S3, or any web server). The entry point is `index.html`.

## Content rules

Copy is based on the actual product (offline Windows desktop app, local SQLite data, GST billing, inventory/repairs/girvi). Do not add claims the product does not support (no cloud sync, no mobile app, no online payments) unless those features exist.
