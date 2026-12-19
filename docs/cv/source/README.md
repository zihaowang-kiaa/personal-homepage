# CV editions

Both editions use `cv_4.tex` and `resume.cls`. `cv_blue.tex` selects Klein blue (`#002FA7`); `cv_red.tex` selects the original red (`#C41230`, RGB 196, 18, 48). They share all wording, fonts, spacing, and pagination. The library link uses SciXplorer with the original library ID.

From the repository root, run:

```sh
python3 docs/cv/source/build.py
```

The build requires Python 3 and TeX Live or MacTeX with `pdflatex`. It runs each edition twice, writes temporary files to ignored `output/build/cv/`, and updates `docs/cv/Zihao_2026_blue.pdf` and `docs/cv/Zihao_2026_red.pdf`. It also copies the red edition to `docs/cv/source/cv_4.pdf`, `docs/cv/Zihao_2026.pdf`, and the root `Zihao_2026.pdf` to keep existing links current.

The default `SOURCE_DATE_EPOCH` is 2026-12-20 00:00:00 UTC. Set that variable to choose another reproducible build date.

Update the publication entries in `cv_4.tex` and the matching records in `references.bib` together. The TeX entries control the printed text. Each arXiv identifier links to the preprint, and each journal reference links to its DOI.
