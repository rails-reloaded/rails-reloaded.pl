# Working in this repository

- The site is English. Copy states only what the products do today, taken from their repositories;
  no planned features.
- A product is one file in `content/`. The menu, the footer and the home page cards read the product
  pages (`layouts/partials/products.html`); never list products by hand in a template.
- Screenshots go to `assets/img/screens/<name>.<ext>`; mockups stay as the fallback.
- The wordmark is the text "Rails Reloaded" in Anta, as on the editors' boot splash; no logo image.
- Colours, fonts and sizes are tokens at the top of `assets/scss/main.scss`.
- Before handing over: `make build` and `git diff --check`, then check in `public/` that the home
  page and every product page exist and that the menu links them all.
