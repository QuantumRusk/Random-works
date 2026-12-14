# Serein No. 01 — asset prompts

The site includes four rendered stills and seven video clips. The prompts below document the scenes and frame handoffs used to make them; the illustrated SVGs remain available as fallbacks.

## Render order

1. Render the four stills below as PNG files: `still_garden.png`, `still_atelier.png`, `still_blend.png`, and `still_hero.png`.

2. Render the four dive clips, using each matching still as its **first/start frame**. Save them as `dive_garden.mp4`, `dive_atelier.mp4`, `dive_blend.mp4`, and `dive_hero.mp4`.

3. Extract actual boundary frames from the rendered dives and save them under `assets/frames/`: `last_garden.jpg`, `first_atelier.jpg`, `last_atelier.jpg`, `first_blend.jpg`, `last_blend.jpg`, and `first_hero.jpg`. For `conn_1.txt`, attach `last_garden.jpg` as the **first/start** image and `first_atelier.jpg` as the **last/end** image. Follow the same pairing for `conn_2.txt` (atelier → blend) and `conn_3.txt` (blend → hero). Render `conn_1.mp4`, `conn_2.mp4`, and `conn_3.mp4`.

4. Put the PNGs in `assets/` and MP4s in `assets/vid/`. Add those clip paths to the `sections` and `connectors` arrays in `script.js`.

Use one image model for all stills and one video model for all seven clips. For the selected fly-through camera, the video tool must support a start image on dives and both a start and end image on connectors. Connector endpoints must come from the rendered dives, not from the original stills. Use 16:9 video at 1080p if available, no audio, 8 seconds per dive and 5 seconds per connector. Keep the full prompt text and attach the named frames; don't ask the model to render visible copy or a logo.

The scene stills are 3:2 as required by the `lets-scroll` workflow. The videos are 16:9. Keep the bottle and all key scene details near the center so the page can crop safely at different viewport sizes.

This desktop build needs four stills and seven clips total: four 8-second dives and three 5-second connectors. Leave room for re-renders while matching the start and end frames.
