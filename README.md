# بَتْلة | Batla Bouquet Studio

Arabic RTL florist storefront demo by TEVORLI. The standalone site is in `dist/`. This is an independent demo branch. Do not merge it into the car showroom branch.

## Local preview

Run `python -m http.server 8000 --directory dist` and open http://localhost:8000.

## Features

- Browse the full catalog at `/#bouquets` or open the designer at `/#studio`. Search, occasion filters, price sorting, shuffle, undo and gift messages run locally.

- 36 editable arrangements with JOD budget filters and live totals.
- Twelve flower varieties with adjustable quantities, foliage, wrapping, ribbon, cards and envelopes.
- Canvas renderer with 3D flower positions, projected photographic sprites and layered wrapping. Drag to rotate, tilt or use the view controls. Export the composition as PNG.
- Local favourites omit the message. The cart is session-only. Checkout is simulated, with no payment processing or order submission.

## Customization

Edit `dist/app.js` for demo pricing and presets, `dist/scene.js` for the renderer and `dist/style.css` for layout and styling. Serve the dist directory on any static host. Font license is in `dist/license.txt`.
