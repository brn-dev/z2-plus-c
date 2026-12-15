# z²+c

Minimal artist website for **z²+c**, formerly **Formic Heist**. Plain HTML, CSS, and JavaScript with no build step or third-party embeds.

## Preview locally

From this directory, start any static web server. With Python installed:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open [localhost:4173](http://localhost:4173). You can also open `index.html` directly.

## Publish to GitHub Pages

1. Commit and push the site to the `main` branch of `brn-dev/z2-plus-c`.
2. In the repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. In **Actions**, open **Deploy artist website** and choose **Run workflow** if a deployment has not already started.

Once the deployment succeeds, the site will be available at **https://brn-dev.github.io/z2-plus-c/**. This is the website address to use for your artist profile. Future pushes to `main` deploy automatically.

The included [workflow](.github/workflows/pages.yml) publishes only the website files. No API keys or additional secrets are needed. See [GitHub's publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for the repository setting.

## Edit the site

- `index.html`: name, artist links, individual tracks and their streaming links, contact email, and search/social metadata.
- `styles.css`: layout, colors, typography, and responsive styles.
- `background.js`: gently blurs the background shortly after scrolling begins, then holds a softer blur past the name section. The artwork stays sharp at the top and when reduced motion is requested; the site also works without JavaScript.
- `assets/`: optimized copies of the supplied fractal background and streaming avatar, plus icons and a social preview. The original image files are untouched.
- `assets/fractal-3840-lossless.webp`: the full 3840 × 1608 background, encoded losslessly from the supplied PNG. Its decoded pixels match the original. All screen sizes use this version to preserve fine detail when the image fills the viewport.
- `assets/covers/`: release artworks, retrieved from the linked Spotify releases via public oEmbed metadata and stored locally as WebP images.

All local asset paths are relative so the site works under the `/z2-plus-c/` GitHub Pages path. If you move to a different repository or domain, update the canonical URL, Open Graph URLs, and structured-data URLs in `index.html`.

## Share via QR code

Open the small QR icon above the footer or bookmark [the QR panel](https://brn-dev.github.io/z2-plus-c/#qr). Choose **Artist website** to share the site itself, or choose the artist profile or a track and a streaming service. The panel reads the existing links in `index.html` and only offers available services. The title, code, and destination URL fit in one screenshot. Download QR code saves just the code as a PNG.

`assets/share.js` loads [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) from `assets/vendor/` when you open the panel. All codes are generated in the browser.

## Music links

Find the individual streaming links in the [Music section](https://brn-dev.github.io/z2-plus-c/#music).

Contact: [z2.plus.c.music@gmail.com](mailto:z2.plus.c.music@gmail.com)
