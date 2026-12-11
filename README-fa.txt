# HtmlXt AI — Version 3

## Package contents
- `Index.html`: website interface (GitHub Pages).
- `worker.js`: Cloudflare Worker backend for Gemini.

## 1) Update the website
1. Open your GitHub repository: https://github.com/teylorxt-alt/Htmlxt
2. Open `Index.html` (or the current home page file).
3. Choose Edit (pencil), replace the complete file with the supplied `index.html`. If GitHub asks about the filename, use lowercase `index.html` as the home page filename.
4. Commit the change to the `main` branch.
5. Wait for GitHub Pages to publish the update.

## 2) Update the Cloudflare Worker
1. Open the Cloudflare dashboard and select Worker `htmlxt-gemini`.
2. Open **Edit code**.
3. Replace the Worker code with the contents of `worker.js`.
4. Save and Deploy.

## 3) Check the secret
In Worker Settings → Variables and Secrets, confirm that a secret exists with the exact name:
`GEMINI_API_KEY`

The value must be your Gemini API key. Do not paste the key into GitHub, HTML, chat, or this README.

## 4) Test
Open the GitHub Pages website, enter a short request, and press **ارسال به Gemini**.

If you get an error, share the error text only. Never share the API key.
