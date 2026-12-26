# VellumPDF

PDF tools that run entirely in your browser: merge, split, compress, OCR, sign,
redact, convert, and clean up bad scans. **Your files are never uploaded.**

Try it: [vellumpdf.ch](https://vellumpdf.ch/en) · Français : [vellumpdf.ch](https://vellumpdf.ch)

## What it does

- **Make a document readable**: removes shadows, whitens the background, sharpens
  the text and straightens the page of a scanned or photographed document.
- **73 tools** to organize, convert, edit, protect and optimize PDFs.
- **19 interface languages.**
- No account, no ads, no watermark, no daily limit.

## Check the "no upload" claim yourself

Open a tool, load the page fully, then cut your connection and process a file.
Or keep the browser's Network tab open: after each result, the tool also shows
how many bytes the page sent since you dropped the file.

Four features do use the network, by design:

| Feature | What leaves the device |
| --- | --- |
| Signature timestamp (`api/timestamp.ts`) | A SHA-256 hash, never the document |
| Device-to-device transfer (`api/relais.ts`) | Encrypted connection parameters; the file goes directly between the two devices |
| Text recognition in a language the site does not include | Nothing about the document; the language data is downloaded from GitHub |
| Local AI assistant (opt-in) | Nothing about the document; the model is downloaded from a third party |

The public site counts page views and which tool was used through Vercel
Analytics. It never records file names or content.

## Self-host it with Docker

```bash
git clone https://github.com/dogbe-multisystem/vellumpdf.git
cd vellumpdf
docker compose up -d --build   # http://localhost:8080
```

The image is built on your machine (a few minutes); nothing is published on a
registry yet. The container is a plain nginx serving static files: it runs
without root, needs no volume or database, and never receives a document.
Visitor logs are off by default.

Put it behind your usual HTTPS reverse proxy if other devices will use it:
browsers only allow the camera and some cryptographic functions over HTTPS or on
`localhost`. Signature timestamps and device-to-device transfer are not included
in the container, because they rely on the two Vercel functions in `api/`.

## Run it locally

Requires a recent Node.js (developed with Node 22 or later).

```bash
npm ci
npm run dev      # http://localhost:5173
npm test
npm run build    # static site in dist/
```

`npm run build` also prerenders every page in every language and writes the
sitemap. The two functions in `api/` are written for Vercel; every other tool
works from the static files alone.

## How it is built

React 19, TypeScript, Vite and Tailwind CSS. PDF work relies on pdf-lib, pdf.js,
qpdf (WebAssembly) and Tesseract (WebAssembly). The PDF
engines, the fonts and the OCR data of the included languages are served from this
repository.

- `src/lib/tools.ts`: the list of tools
- `src/pages/tools/`: one file per tool
- `src/lib/pdf.ts`: shared PDF engine

Most code comments are in French.

## Licence

The code is released under the [GNU AGPL v3](LICENSE). If you run a modified
version for other people, you must offer them its source code.

To use VellumPDF in a closed-source product, write to contact@vellumpdf.ch about
a commercial licence. Third-party components keep their own licences: see
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The VellumPDF name and logo are not covered by the AGPL. If you publish your own
version, use another name, and replace the publisher details, contact address and
payment links in `src/lib/commerce.ts`.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md). Report security issues privately to
contact@vellumpdf.ch, never in a public issue.
