# Rails Reloaded — Hugo

The website of Rails Reloaded, published at [rails-reloaded.pl](https://rails-reloaded.pl/).

## Running

Requires Hugo Extended 0.170 or newer and Dart Sass (`sass` in `PATH`).

```bash
make runserver
```

Another port: `PORT=1314 make runserver`.

Production build:

```bash
make build
```

## Content

- `content/<product>.md` — one page per product. The front matter (`title`, `short`, `kind`, `step`,
  `weight`, `tagline`, `screen`, `caption`, `features`) feeds the page, the menu, the footer and the
  cards on the home page; `weight` sets their order.
- `layouts/index.html` — the home page: hero, workflow, platform, open by design.
- `layouts/_default/product.html` — the one template of every product page.
- `layouts/partials/products.html` — the list of products (pages with `kind`), sorted by `weight`.
- `assets/scss/main.scss` — the whole visual layer; tokens at the top.
- `hugo.toml` — links (`core_repo`, `spec_repo`, `facebook`) and `social_image`.

## Screenshots

`layouts/partials/screenshot.html` shows `assets/img/screens/<name>.jpg` (or `.png`, `.webp`) when
the file exists, and a mockup from `layouts/partials/mock/<name>.html` otherwise. The names are:

| File | Where |
|---|---|
| `hero` | home hero |
| `vehicle-editor` | Vehicle Editor page |
| `scenery-editor` | Scenery Editor page |
| `open-specification` | Open Specification page |
| `core` | Open-Source Core Platform page |

Drop a file in with that name and rebuild; no template changes. Set `social_image` in `hugo.toml`
(e.g. `img/screens/simulator.jpg`) to give shared links a preview image.

## Simulators

`content/simulators.md` lists the simulators built on the platform (`[[simulators]]`: name, slug,
status, platforms, links, text, `screenshot` and its `caption`). A simulator's icon is
`assets/img/simulators/<slug>.{svg,png,jpg,webp}`.

Third-party material is listed in `THIRD_PARTY_NOTICES.md`.

## GitHub Pages

`.github/workflows/pages.yml` builds the site on every push to `main` and deploys it to GitHub Pages
(**Settings → Pages → Source: GitHub Actions**). `static/CNAME` assigns the domain `rails-reloaded.pl`.
