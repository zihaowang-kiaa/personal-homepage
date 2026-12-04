# CV editions

Both editions use `cv_4.tex` and the unchanged `resume.cls`. `cv_blue.tex` selects Klein blue (`#002FA7`); `cv_red.tex` selects the original red (`#C41230`, RGB 196, 18, 48). They share all wording, fonts, spacing, and pagination. The library link uses SciXplorer with the original library ID.

From the repository root, run:

```sh
python3 docs/cv/source/build.py
```

The build requires Python 3 and TeX Live or MacTeX with `pdflatex`. It runs each edition twice, writes temporary files to ignored `output/build/cv/`, and updates `docs/cv/Zihao_2026_blue.pdf` and `docs/cv/Zihao_2026_red.pdf`. It does not overwrite either compatibility copy named `Zihao_2026.pdf`.

The default `SOURCE_DATE_EPOCH` is 2026-12-04 00:00:00 UTC, which keeps PDF metadata and identifiers stable across repeated builds with the same TeX installation. Set that environment variable explicitly to choose another reproducible build date. The original source was verified against the published two-page PDF before adding the color editions; both page content streams matched exactly.
