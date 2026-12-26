# AxiDraw studio

Make art and plot it on an AxiDraw, straight from the browser. It opens SVG files from Illustrator, turns photos into lines, adds text, hatches fills, matches colors to the pens you own, and runs the plotter over USB.

**Open the app:** https://csuter931.github.io/AxiDraw-Studio/

It needs Chrome or Edge on a computer. To install it as an app with its own window, use the install button in the address bar.

## Your work stays with you

Pieces, the queue, the notebook and your supplies are saved in your own browser. Nothing is uploaded. Use **Supplies > Back up everything** to save a copy or to move to another computer.

## Files

- `index.html` is the whole app in one file. It is built, so change the files in `src` instead.
- `src/build.py` puts it together. `shell.html` is the layout, `base.css` and `app.css` the design, `shell.js` the Make and Plot flow. `base-0.5.5.html` holds the plotting engine and tools.

AxiDraw is a product of Evil Mad Scientist and Bantam Tools. This app is not made or supported by them. It uses the published EiBotBoard commands.
