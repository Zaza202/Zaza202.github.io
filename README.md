# Mohamed Mahfouz — interactive CV

Live at **https://zaza202.github.io**

Built with React, Tailwind CSS v4 and Framer Motion (Vite). The skills section is a scroll-linked
kinetic typography marquee; the page also has a separate blog at `#blog`.

## Layout

- `index.html` — the built, self-contained page that GitHub Pages serves (don't edit by hand)
- `source/` — the React project
  - `src/data.js` — all CV content and blog posts; edit here to update the site
  - `src/KineticMarquee.jsx` — the skills marquee
  - `src/App.jsx` — page sections, hover effects and the blog
- `.github/workflows/build.yml` — rebuilds `index.html` automatically when anything in `source/` changes

## Updating the site

Edit files in `source/`, commit and push. GitHub Actions rebuilds the page and commits the new
`index.html`, and GitHub Pages publishes it a minute later. Pull afterwards to get the rebuilt file.

To preview locally:

```
cd source
npm install
npm run dev
```

`npm run build` writes the built page to `../index.html`.

## Blog posts

Add posts to the `posts` list at the bottom of `source/src/data.js` (an example is in the comment
there). The blog shows a "No posts yet" state while the list is empty.
