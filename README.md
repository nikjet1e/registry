# Mathu & Nikhil's baby registry

A one-page gift registry. No build step: the files here are the website.

## Files

- `index.html` is the page. You rarely need to touch it.
- `items.js` holds every gift, shop link and setting. This is the file you edit.
- `images/` holds product photos.

## Put it online with GitHub Pages

1. Create a new repository on GitHub and upload everything in this folder (including `.nojekyll`).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Before you share the link

1. Open `items.js` and add your WhatsApp numbers under `whatsapp`, as digits only with the country code (for example `"60123456789"`).
2. Tap an **Ask** button on your phone to check the draft message opens in the right chat.

## Everyday edits (all in `items.js`)

- **Mark an item as bought:** change `taken: false` to `taken: true`. The card turns grey and moves to the end.
- **Tag a favourite:** change `mostWanted: false` to `mostWanted: true`.
- **Show how many you'd like:** fill in `want`, for example `want: "about 6"`.
- **Change or add a shop:** edit the `shops` list for that product. Two or three shops per product works best.
- **Add a product:** copy one whole `{ ... }` block in `products`, paste it below, and change the details. Give it a new `id`.

## Photos

Save each photo as `<id>.jpg` in the `images` folder, using the product's `id` from `items.js`:

`crib.jpg`, `monitor.jpg`, `highchair.jpg`, `playmat.jpg`, `bouncer.jpg`, `pail.jpg`, `pillow.jpg`, `nightlight.jpg`, `changingmat.jpg`, `tub.jpg`

The pick-whatever-you-love items can have a photo too, named after their `id` (for example `muslins.jpg`).

Landscape or square photos on a white background look best. A product without a photo shows a small sun instead.

## Good to know

- The site is public: anyone with the link can open it, and your WhatsApp numbers can be read from it. Search engines are asked not to list it.
- The page can't know what has been bought. Guests ask you on WhatsApp, and you update `taken` yourself.
