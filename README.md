# TEchNNIS website

The website for TEchNNIS, the indoor tennis studio in Olivar de los Padres, CDMX. Spanish first, with an English
version. Built with [Astro](https://astro.build) as a static site for GitHub Pages, in the same style as the Stadiora
Labs site.

| Page | Spanish | English |
| --- | --- | --- |
| Players (home) | `/` | `/en/` |
| Academies and clubs | `/academias/` | `/en/academies/` |

## Work on it

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # type and template check
npm run build    # static site in dist/
```

## Where things live

- **All the text** is in `src/i18n/es.ts` (Spanish) and `src/i18n/en.ts` (English). Edit the words there, not in the
  components. Both files have the same keys.
- **Contact details, address and launch switches** are in `src/site.config.ts`: email, WhatsApp, Instagram, and
  `INDEXABLE` (search engines are blocked until it is `true`).
- **Images** are in `src/assets/img/`. Astro resizes and converts them to WebP on build.
- **Sections** are in `src/components/home/` (players page) and `src/components/AcademiesPage.astro`.

The sign-up form stores nothing: it opens WhatsApp with a prefilled message to the studio's number.

## Going public

Every push to `main` publishes the site with `.github/workflows/pages.yml`. One-time setup:

1. Settings → Pages → Source: **GitHub Actions**.
2. Run the **pages** workflow (Actions → pages → Run workflow). The site appears at `https://<owner>.github.io/<repo>/`.

Until step 1 is done, the workflow fails at `configure-pages`.

When you connect the domain: add it under Settings → Pages → Custom domain, add a `public/CNAME` file containing the
domain, and set `INDEXABLE = true` in `src/site.config.ts`.

Note: GitHub Pages on a **private** repository needs a paid GitHub plan, and the published site is public even when the
repository is private.
