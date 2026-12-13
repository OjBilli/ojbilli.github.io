# Oghenemaro Ojekudo — Portfolio

A responsive editorial-style personal portfolio built with plain HTML, CSS and JavaScript. Designed for GitHub Pages.

## 1. Before publishing

Open `index.html` and replace these placeholders:

- `YOUR_EMAIL@example.com` with your public contact email (appears in the contact section and mail link).
- The LinkedIn `href="#"` with your real LinkedIn profile URL. Remove the `data-placeholder-link` attribute once updated.
- Add a real headshot if you want one. The hero currently uses a designed monogram graphic, so no photo is required.
- Add your CV PDF to `assets/documents/` and create a visible download link if desired.
- Add public GitHub repository links or case-study pages to the project cards when ready. Do not publish private code or confidential client information.

Review project dates and descriptions for accuracy before making the site public.

## 2. Preview locally

You can open `index.html` directly in a browser. For a local server, from this folder run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Publish with GitHub Pages

For the clean address `https://ojbilli.github.io`:

1. Create a **public** GitHub repository named exactly `ojbilli.github.io`.
2. In Terminal, navigate to this folder and run:

```bash
git init
git add .
git commit -m "Create personal portfolio website"
git branch -M main
git remote add origin https://github.com/OjBilli/ojbilli.github.io.git
git push -u origin main
```

3. On GitHub, open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the Pages deployment to finish. Visit `https://ojbilli.github.io`.

If the repository already exists, clone it first or update the remote rather than running `git remote add` again.

## 4. Updating the site

After editing files:

```bash
git add .
git commit -m "Update portfolio"
git push
```

GitHub Pages will redeploy automatically.

## Notes

- No build step, package manager or framework is required.
- The Google Fonts import requires an internet connection; system fallbacks are included.
- The theme toggle stores the visitor's preference in browser local storage.
- The project illustrations are CSS artwork, not screenshots of shipped products.
