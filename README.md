# Serein — perfume landing page

A premium concept perfume site built around the `lets-scroll` camera-flight engine. The experience follows Serein No. 01 from ingredient garden to atelier, blending table, and hero bottle. The included SVG scenes are temporary, self-contained posters so the page is presentable before custom renders are made.

## Preview

Open `index.html` in a browser. The story is controlled by scrolling; use the top navigation or the route dots to jump between scenes. The scent-note cards and add-to-bag interaction are included below the journey.

## Add the rendered camera clips

The complete image and video prompts are in [`prompts/README.md`](prompts/README.md). Render all four stills and seven video clips, then save the files to the names listed there. Set `USE_SCRUB_CLIPS` to `true` in `script.js`. The scroll engine will then use the rendered stills as posters, scrub each dive, and fly through the frame-locked connectors as the visitor scrolls.

The video tool needs start-frame conditioning for all dives and start plus end-frame conditioning for connectors. The connector endpoints must be extracted from the actual adjacent dive renders. The project folder did not include a video-rendering CLI or ffmpeg, so the included SVG posters are the current visual fallback until the prompt renders are supplied.
