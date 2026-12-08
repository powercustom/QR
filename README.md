# QR

QR on the visiting card.

This repository holds the **Power Stuntz** landing page (bike garage of Mohammad Noman)
that the visiting-card QR code opens. Plain HTML, CSS and JavaScript. No backend, no paid services.

Live site: https://powercustom.github.io/QR/

## Files

| File | What it is |
|------|------------|
| `index.html` | The page |
| `style.css` | Colours, layout and animations |
| `script.js` | Greeting, "Save Contact" button, fade-in |
| `favicon.svg` | Browser tab icon |
| `power-stuntz-qr.png` | Print-ready QR card that opens the live site |
| `power-stuntz-qr-plain.png` | Plain black-and-white QR code |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |

## Contact links used

- Call: `tel:+917887693910`
- WhatsApp: `https://wa.me/917887693910`
- Instagram: `https://instagram.com/powerstuntz`

## Turn on GitHub Pages (repository owner, once)

Open **Settings > Pages**. Under *Build and deployment* choose **Deploy from a branch**,
branch **main**, folder **/ (root)**, then **Save**. After 1-2 minutes the site is live at
https://powercustom.github.io/QR/

All links in the page are relative, so it works from the `/QR/` subpath.

## Update the site

Edit the files, then:
```
git add .
git commit -m "Update page"
git push
```
GitHub Pages republishes automatically in about a minute. The QR code does not change.

### Important: bump the version number after a design change

Phones keep `style.css` and `script.js` for up to 10 minutes. If the page changes but
the old CSS is still saved, the page looks broken. To stop that, `index.html` loads them
with a version number:

```
<link rel="stylesheet" href="style.css?v=3">
<script src="script.js?v=3"></script>
```

Every time you change `style.css` or `script.js`, raise the number (`v=3` -> `v=4`) in
**both** lines of `index.html`. Phones then download the new files straight away, and
visitors never need to clear their cache.

## Keep the address the same

The printed QR code opens `https://powercustom.github.io/QR/`. Renaming this repository,
renaming the `powercustom` account, or making the repository private on a free plan will
break every printed QR code.
