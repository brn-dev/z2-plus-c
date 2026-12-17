# z²+c

Minimal artist website for **z²+c**, formerly **Formic Heist**. Plain HTML, CSS, and JavaScript with no build step or third-party embeds.

## Preview locally

From this directory, start any static web server. With Python installed:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open [localhost:4173](http://localhost:4173). You can also open `index.html` directly.

## Publish to GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) publishes the website to [z2c.at](https://z2c.at/) on every push to `main`. In [the repository's Pages settings](https://github.com/brn-dev/z2-plus-c/settings/pages), use **GitHub Actions** as the source, set the custom domain to `z2c.at` and enable **Enforce HTTPS**.

## Edit the site

- `index.html`: name, artist links, individual tracks and their streaming links, contact email, and search/social metadata.
- `styles.css`: layout, colors, typography, and responsive styles.
- `background.js`: gently blurs the background shortly after scrolling begins, then holds a softer blur past the name section. The artwork stays sharp at the top and when reduced motion is requested; the site also works without JavaScript.
- `assets/`: optimized copies of the supplied fractal background and streaming avatar, plus icons and a social preview. The original image files are untouched.
- `assets/fractal-3840-lossless.webp`: the full 3840 × 1608 background, encoded losslessly from the supplied PNG. Its decoded pixels match the original. All screen sizes use this version to preserve fine detail when the image fills the viewport.
- `assets/covers/`: release artworks, retrieved from the linked Spotify releases via public oEmbed metadata and stored locally as WebP images.

All local asset paths are relative. The **Artist website** QR code uses the canonical URL in `index.html`. Keep that URL, the Open Graph URLs and the structured data in sync if the domain changes.

## Search and track links

When adding a release in `index.html`, give its list item a unique, stable ID like `ponder`. Add the matching title, duration and [track link](https://z2c.at/#ponder) to the `MusicGroup.track` list in the JSON-LD block. For example, 3 minutes and 27 seconds is `PT3M27S`.

The [sitemap](https://z2c.at/sitemap.xml) lists the homepage. All tracks are sections of that page.

## Share via QR code

Open the small QR icon above the footer or bookmark [the QR panel](https://z2c.at/#qr). Choose **Artist website** to share the site itself, or choose the artist profile or a track and a streaming service. The panel reads the existing links in `index.html` and only offers available services. **Download QR code** saves a PNG with the title, subtitle, QR code, and full destination URL.

`assets/share.js` loads [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) from `assets/vendor/` when you open the panel. All codes are generated in the browser.

## Music links

Find the individual streaming links in the [Music section](https://z2c.at/#music).

Contact [hello@z2c.at](mailto:hello@z2c.at).
