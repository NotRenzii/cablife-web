# CabLife web pages

Simple pages hosted free on GitHub Pages from the public repository
https://github.com/NotRenzii/cablife-web (it holds only this folder: no app code, no keys).

- `email-confirmed/index.html`: where Supabase sends drivers after they tap the confirmation link.
  It removes the login details Supabase adds to the address, stores nothing, and shows
  "This link has expired" if Supabase reports an error.
- `index.html`: a plain CabLife page, so the site's home address isn't a 404.

Live address: https://notrenzii.github.io/cablife-web/email-confirmed/

## Publishing a change

After committing changes to this folder in the app repository, run this from the app's folder:

```bash
git subtree push --prefix web cablife-web main
```

GitHub Pages updates the live page within a minute or two.
