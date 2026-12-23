# Simar Narula: personal website

A plain HTML/CSS site with no build step. GitHub Pages can host it as-is.

```
index.html      About, news, research experience, selected honors
projects.html   Course term projects and IPT 2025
talks.html      Presentations, posters, lectures, workshops
honors.html     Competitions, fellowships, examinations
cv.html         CV summary + PDF download
assets/css/style.css   All styling (light/dark colours are at the top)
assets/js/main.js      Theme toggle, mobile menu, email links
assets/Simar_Narula_CV.pdf
assets/img/            favicon.svg, and profile.jpg once you add one
```

## Common edits

- **Add your photo:** save a square image as `assets/img/profile.jpg`. It replaces the "SN" circle automatically.
- **Update the CV:** copy the new PDF over `assets/Simar_Narula_CV.pdf`.
- **Add a news item:** copy one `<li>` in the News list in `index.html`.
- **Add a project:** copy one `<article class="card project-card">` block in `projects.html`.
- **Change the accent colour:** edit `--accent` in `assets/css/style.css` (once under `:root` for light mode, once under `[data-theme="dark"]`).

## Preview locally

```bash
python3 -m http.server 8765 --directory website
```

Then open http://localhost:8765.

## Publish on GitHub Pages

1. Create a new public repository on GitHub named exactly **`SNarula14.github.io`**.
2. Push the contents of this `website/` folder to it:
   ```bash
   cd website
   git init -b main
   git add .
   git commit -m "Personal website"
   git remote add origin https://github.com/SNarula14/SNarula14.github.io.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages** and set the source to *Deploy from a branch*, `main`, `/ (root)`.
4. After a minute the site is live at **https://snarula14.github.io**. The existing
   `academic-materials` site keeps working at `https://snarula14.github.io/academic-materials/`.

A custom domain (like `simarnarula.com`) can be added later under Settings → Pages → Custom domain.
