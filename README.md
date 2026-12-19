# Zihao Wang Personal Homepage

Personal academic homepage of Zihao Wang, built with plain HTML, CSS, and JavaScript.

[Live site](https://zihaowang-kiaa.github.io/personal-homepage/)

## Pages

- `index.html` — interactive architectural collage, introduction, research, posts preview, and contact.
- `pages/publications.html` — first-author and co-authored publications, with SciXplorer links.
- `pages/high-redshift-black-holes-agns.html` — Little Red Dots, black holes, and the LUMINA film.
- `pages/high-redshift-galaxies-star-formation.html` — THESAN-ZOOM and early galaxies.
- `pages/artificial-intelligence-astronomy.html` — machine learning for astronomy.
- `pages/posts.html` — cinema, music, essays, photographs, and lecture notes.

## Preview and validate

No dependencies or build step are needed:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000/index.html). Validate all six pages separately:

```bash
python3 tools/check_site.py
```

The checker inspects local references, fragment links, duplicate IDs, heading counts, and obviously invalid video files. It also compares arXiv IDs across Publications, the CV source, and the BibTeX records. Check responsive layouts, media playback, reduced motion, and the photo viewer in a browser before publication.

## Editing

Page content lives in the HTML. `content/` contains matching editorial notes, not a build pipeline. Shared styles and video behaviour live in `assets/css/site.css` and `assets/js/site.js`; each page type has a separate stylesheet. The current design combines a near-black background, Times-style editorial typography, and the original architectural cutouts with revised scale and contrast. A Klein-blue phosphor treatment on the door and a generated white photographic figure concentrate the light within the collage. The mouse-tethered network is confined to the homepage stage and uses 65 points, cool blue-grey lines, and 0.13 opacity. Pages follow ordinary document flow; the Cosmic dawn section, pointer lamp, and scroll parallax have been removed. The homepage hero contains no video. Its Research section has an interactive paper gallery and three equally sized 16:9 video previews with native controls, muted playback when visible, offscreen pausing, and reduced-motion support. The Blue / Red button switches between Klein blue and the original red palette, retaining the current Times layout and content. The choice is saved locally and shared by all six pages.

Images and web videos live in `assets/`; original photographs remain in `albums/`. Ordinary image previews may use expressive crops, while quantitative figures retain their full frame, labels, colormaps, and scale bars. The LUMINA movie is a web rendition of the supplied 4K source; preserve its scientific frame and labels. CV files live in `docs/cv/`: `Zihao_2026_blue.pdf` and `Zihao_2026_red.pdf` share content and layout. All CV links, including the single Contact link, follow the selected website palette. Run `python3 docs/cv/source/build.py` to regenerate both editions and refresh the red compatibility copies used by existing bookmarks.

See [design notes](docs/design-notes.md) for editorial rules, media provenance, and interactions, and [the flash-figure record](docs/media/flash-figure.md) for its exact generation prompt. `archive/` and `output/` preserve ignored local source and verification material; they must never be committed or used as dependencies of published pages.
