# Design and maintenance notes

## A house with working rooms and a garden

The homepage is the front room: an introduction, research directions, and routes to the rest of the house. Three research pages are working rooms. The posts page is the garden, with cinema, music, essays, photography, and lecture notes. The mailbox and CV remain ordinary, directly usable links.

Use atmosphere to support navigation rather than conceal it. Drag interactions on the homepage are an additional way to explore; visitors must retain click and keyboard routes. Implementation notes, authoring commands, and unfinished placeholders belong in documentation, never in visible page copy.

## Editorial style

Keep visible titles and subtitles short, direct, and informative: “Research”, “Posts & photos”, “Publications”, and “Contact”. Introduce research by stating what the project studies or does, not how the author's work is organized. Retain scientific meaning, publication titles, author lists, and original quotations. The house/garden concept informs the visual design; it does not need explanatory prose on the page. Album entries show their names without invented mood taglines or small-print collection filler.

## Visual direction

- Near-black `#08090a`, off-white text (`#e8e8e2` on the homepage), Klein blue `#002fa7`, and restrained pale-blue highlights form the palette.
- Use Times New Roman / Times for a newspaper and journal character: upright bold headings, regular serif body text at 18–19 px, and restrained Arial utility text. The homepage name is 82–112 px on desktop and 64–82 px on mobile, with only slight negative spacing. Subpage headings are 64–80 px on desktop and 44–54 px on mobile. Keep normal tracking elsewhere; avoid decorative title italics, widely spaced capitals, and tiny monospaced labels.
- Reweight the original architectural collage through scale, contrast, and placement. The house, ruin, door, ground, and magazine cutouts remain, with one blue door and a small white figure carrying the brightest tones. Keep these elements clear of body text and scientific figures. Preserve imperfect material edges and generous dark space instead of adding ornamental interface chrome.
- Preserve the portrait's original colors. Do not apply grayscale, desaturation, or a color-changing overlay to the portrait.
- Only ordinary image previews may be cropped. Quantitative figures retain their full frame, colormaps, labels, scale bars, and numerical content, with contain-style fitting where needed. Decorative effects must not recolour scientific originals.
- The garden is quieter and more intimate: a photographic opening, asymmetric journal layouts, and broad album rows. Expressive preview crops are appropriate for photographs because original files remain available.

## File responsibilities

`index.html` and the five documents in `pages/` contain the published semantic structure and editorial content. `content/*.md` retains the source material and research notes; there is no automatic Markdown-to-HTML conversion.

`assets/css/site.css` provides shared focus and accessibility rules. `home.css`, `research.css`, `posts.css`, and `publications.css` own their page layouts. `editorial.css` defines the shared Times typography and responsive type scale. `atmosphere.css` contains small shared display rules, including the screen-reader-only stage status. Load the baseline before the page stylesheet.

`assets/js/site.js` manages ambient-video motion preferences, visibility-based pausing, and native playback controls; it does not create a floating motion status control. `home.js` owns the interactive room stage, navigation, and old publication bookmarks; `research.js` owns project navigation and external-link behavior; `posts.js` owns section navigation and the photograph viewer. Load shared behavior before page-specific behavior, using deferred scripts.

`assets/js/background-lines.js` adapts the MIT-licensed canvas-nest v1.0.1 script from the earliest local `mousemove.js`. It pauses offscreen and in hidden tabs, and renders a still frame when visitors prefer reduced motion. Its current script-tag configuration uses 65 points, colour `143,163,205`, opacity `0.13`, and z-index `-1`. The script's original 6000/20000 squared-distance thresholds, outer-ring-only attraction, and thin strokes remain unchanged. Load it synchronously as the final script element, since it reads configuration from the last script tag. The opaque hero scenery naturally covers this background layer. Keep the familiar mouse response and sparse line weight.

### Light and motion

The room stage retains hover swaps, click and keyboard navigation, a draggable figure, and mouse-tethered background lines. The door uses the inline SVG `blue-phosphor` filter to map photographic luminance into deep blue through pale blue-white. Fine scanlines remain confined to that door. A generated near-white photographic silhouette replaces the former figure, with a narrow halation and a small blue afterimage during dragging. Its exact prompt and asset details are recorded in [Flash figure](media/flash-figure.md). The original figure asset remains available.

“Flash Light” and “Pink Phosphor” informed the treatment of photographic highlights and screen-like luminance; pink is not an interface colour requirement. Light is attached to the figure and door, with subtle grain in the stage. There is no pointer-following lamp or full-screen exposure flash, and `atmosphere.js` is no longer loaded. The portrait and scientific media receive none of these effects.

The Cosmic dawn section and its passage have been removed entirely. Pages use ordinary static document flow, with no scroll-linked movement, scroll progress strip, or scroll toggle. Reduced-motion styles remove transitions and the figure's offset afterimage. The stage status is screen-reader-only; visible explanatory status bars are absent. Historical passage artwork and its provenance notes remain as retained material, not as a published scene.

### Publications and LUMINA

`pages/publications.html` lists first-author and co-authored papers with stable arXiv-based anchors, using the shared dark palette and Times editorial typography. `index.html#publications` redirects to it. SciXplorer links retain the original library and bibliographic identifiers.

The homepage hero contains no video. Its Research section has an interactive paper gallery and three equally sized 16:9 video previews with native controls, muted playback when visible, offscreen pausing, and reduced-motion support. The LUMINA research section uses `assets/videos/lumina-agn-3d-web.mp4`: the complete 90-second, 1920 × 1080, 30 fps web rendition of `/Users/manky/Documents/LUMINA_AGN_3D_4K60.mp4`. The 4K60 original remains unchanged. Keep the complete scientific frame and legend; do not crop or colour-grade it. Video pause/play uses native controls, respects reduced motion, and pauses offscreen.

## Assets and preservation

Published images live under `assets/images/`, organized as `portrait/`, `collage/`, `research/`, `journal/`, `albums/`, and `parallax/`. Published video clips live under `assets/videos/`. The previous `source materials/` paths are superseded by the entries in `docs/asset-map.json`.

`assets/images/collage/flash-figure.png` is decorative artwork generated with the built-in imagegen tool on 2026-12-03. It is a transparent 887 × 1774 PNG, used as the small draggable person in the homepage collage. It is not a portrait of the author or scientific content. See [the generation record](media/flash-figure.md). Keep the original architectural cutouts and `talkwoman-drag.webp` as source assets.

The LRD hero uses `assets/videos/bh-star-to-agn-red-to-blue-20s.mp4`, copied unchanged from the 20-second, 1920 × 1080, 60 fps render in `output/bh_star_to_agn_red_to_blue/`. Its matching still is `assets/images/research/bh-star-to-agn-red-to-blue-poster.png`. It preserves the complete evolution from a crimson envelope to an exposed blue-white AGN. Earlier movies remain available as retained assets or local source renders. The movie is an illustrative 3-D rendering, not a calibrated hydrodynamic simulation.

The Proximity zones project retains `assets/images/research/proximity-zones-z6-highres.png`, a 5814 × 6000 PNG rendered directly from the single page of `main_z6.pdf`, and its 1745 × 1800 WebP preview. Keep this scientific original's four-panel layout, colormaps, labels, and scale bars intact; do not apply decorative filters or crop it. The source PDF is retained locally.

The previous cover, now replaced in-page by the LUMINA film, is a separately named, AI-assisted artistic rendering (`proximity-zones-z6-art.png`, with a WebP browsing version). The artwork and the unmodified 6000-pixel simulation figure remain in the assets. The artistic version emphasizes the filaments' depth and the ionized regions; it has no numerical labels, source markers, or calibration bars and must not be presented as quantitative data. Its exact generation prompt and provenance are recorded in `docs/media/proximity-zones-art.md`. Keep both the artistic derivative and the quantitative original clearly distinguished in future uses.

The `album_previews` mapping pairs each original in `albums/` with its optimized WebP preview in `assets/images/albums/`. Keep the originals and the mapping: previews are for efficient browsing, while original links preserve access to the full photograph. Keep album and photograph order intact. Album order is Sri Lanka, USA, Malaysia & Singapore, Tibet, Qinhuangdao, Haikou, and Experimental.

The CV has two editions: `docs/cv/Zihao_2026_blue.pdf` uses Klein blue (`#002fa7`), and `docs/cv/Zihao_2026_red.pdf` uses the original CV red (`#c41230`). They share content, fonts, and layout. All CV links follow the selected site palette, including the single CV link in Contact. Sources and supporting files live under `docs/cv/source/`. The build synchronizes the red edition to `docs/cv/Zihao_2026.pdf` and root `Zihao_2026.pdf` for existing bookmarks.

`archive/` preserves local historical pages, experiments, and source assets. `output/` is for local generated previews and verification artifacts. Preserve these directories locally; do not commit them. Published HTML, CSS, and JavaScript must not depend on either directory.

`tools/organize_assets.py` records the one-time asset-organization workflow (macOS `sips` and `cwebp` are required), and `tools/video/` contains local video-production scripts. Neither is required to serve the website. Review paths and outputs before rerunning media processing; do not replace original photographs with compressed derivatives. The portrait is copied without conversion or color modification.

## Interaction and verification

Use visible focus states, meaningful link labels, and native controls. Albums use `details`/`summary`, so expansion remains available without JavaScript. The photo viewer adds a native modal, previous/next controls, arrow-key navigation, Escape-to-close, an original-file link, and focus restoration. Links to original photographs remain the no-JavaScript fallback.

Honor reduced-motion preferences and keep pause controls for ambient motion. Nonhero photographs should load lazily. No remote font service or JavaScript framework is required.

From the repository root, run `python3 tools/check_site.py`. Serve the site with `python3 -m http.server 8000`, then inspect all six pages in a browser at desktop and mobile widths. Verify keyboard routes, album expansion, viewer controls, media playback, portrait color, figure legibility, and absence of horizontal overflow. The static checker validates local structure and references, not visual appearance or external content.

The standalone cosmic-star-formation / IMF discussion was removed at the author’s request. THESAN star-formation work and publications remain. The photography note credits Angelopoulos and Tarkovsky, and the director list includes Woody Allen.

The homepage THESAN thumbnail is an ungraded frame at 24 seconds from the existing `thesan-zoom-80s.mp4`, resized to 960 × 540 as `thesan-zoom-still.webp`. It preserves the source labels and scale bar.

Visual references: [OMORO Flash Light](https://www.omoro.io/styles/flash-light), [OMORO Pink Phosphor](https://www.omoro.io/styles/pink-phosphor), [Axel Vervoordt — Wabi Inspirations](https://www.axel-vervoordt.com/books/wabi-inspirations), and [Vogelsberger Lab](https://www.vog-lab.com/). These informed selective exposure, photographic luminance, worn materials, and restrained presentation; they are not claims of a single historical movement.

Typography references: [Monotype — Times Modern and modern times](https://enterprise.monotype.com/resources/case-studies/times-modern-and-modern-times) and [Klim — Financier design information](https://klim.co.nz/blog/financier-design-information/). The site uses system Times fonts, not those proprietary commissioned typefaces.

### Palette switch

`palette.css` is loaded after the typography layer. `theme.js` restores `zihao-homepage-palette` from localStorage before page styling, then adds a keyboard-accessible Blue / Red toggle. The homepage and publications navigation display it directly; research and journal pages include it in their section menus. Red uses the original `#bd342c`, warm ivory, and cool pale accent, with a matching red phosphor filter for the doorway. Current Times typography and content remain the same in both modes. Storage failures fall back to a functional in-page switch. Portraits, album photographs, scientific figures, and videos are not recoloured.
