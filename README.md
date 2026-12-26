# AxiDraw studio

Make art and plot it on an AxiDraw, straight from the browser. It opens SVG files from Illustrator, turns photos into lines, adds text, hatches fills, matches colors to the pens you own, and runs the plotter over USB.

**Open the app:** https://csuter931.github.io/AxiDraw-Studio/

It needs Chrome or Edge on a computer. To install it as an app with its own window, use the install button in the address bar.

## Gang sheets and laser cutting

**Sheet** puts many pieces on one page with solid 0.25 in dots in the corners, drawn by the pen. After plotting, save the cut file for the laser. For a camera laser (Epilog Fusion Pro) the file has the dots and the cut lines on their own layers. For a laser without a camera (Epilog Helix) the file starts at the middle of the back left dot, so home the laser there with the red pointer. A layer named `Cut` in an SVG becomes the cut line for that piece.

## Your work stays with you

Pieces, the queue, the notebook and your supplies are saved in your own browser. Nothing is uploaded. Use **Supplies > Back up everything** to save a copy or to move to another computer.

## Files

- `index.html` is the whole app in one file. It is built, so change the files in `src` instead.
- `src/build.py` puts it together. `shell.html` is the layout, `base.css` and `app.css` the design, `shell.js` the Make and Plot flow, `gang.js` and `gang.html` the sheets. `v100.py` and `v110.py` hold the changes made in those versions. `base-0.5.5.html` holds the plotting engine and tools.

AxiDraw is a product of Evil Mad Scientist and Bantam Tools. This app is not made or supported by them. It uses the published EiBotBoard commands.
