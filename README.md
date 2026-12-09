# CabLife web pages

Simple pages hosted free on GitHub Pages from the public repository
https://github.com/NotRenzii/cablife-web (it holds only this folder: no app code and no secret keys).

- `email-confirmed/index.html`: where Supabase sends drivers after they tap the confirmation link.
  It removes the login details Supabase adds to the address, stores nothing, and shows
  "This link has expired" if Supabase reports an error.
- `reset-password/`: where the "Reset your password" email sends drivers. They choose a new
  password, and the page then logs the account out on every phone (handy when a phone is lost).
  It reads the one-time login from the address, removes it from the address bar straight away and
  keeps it in memory only. `reset.js` contains the Supabase project address and the **publishable**
  key: the same public values that are inside the app, safe to share. Never put the secret key here.
  A Content-Security-Policy only lets the page run its own script and talk to CabLife's Supabase.
  It shows the same password rules as the app (8+ characters, uppercase, lowercase, number) as a
  checklist that ticks as you type, with show/hide eye buttons.
- `index.html`: a plain CabLife page, so the site's home address isn't a 404.

Live addresses:
- https://notrenzii.github.io/cablife-web/email-confirmed/
- https://notrenzii.github.io/cablife-web/reset-password/

Both must be listed in Supabase > Authentication > URL Configuration > Redirect URLs.

## Publishing a change

After committing changes to this folder in the app repository, run this from the app's folder:

```bash
git subtree push --prefix web cablife-web main
```

GitHub Pages updates the live page within a minute or two.
