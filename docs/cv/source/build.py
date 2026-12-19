#!/usr/bin/env python3

import os
from pathlib import Path
import shutil
import subprocess


def main():
    source = Path(__file__).resolve().parent
    repository = source.parents[2]
    engine = shutil.which("pdflatex")
    if engine is None:
        mac_tex = Path("/Library/TeX/texbin/pdflatex")
        engine = str(mac_tex) if mac_tex.is_file() else None
    if engine is None:
        raise SystemExit("Install TeX Live or MacTeX with pdflatex to build the CV.")

    environment = os.environ.copy()
    environment.setdefault("SOURCE_DATE_EPOCH", "1797724800")
    environment["FORCE_SOURCE_DATE"] = "1"
    for palette in ("blue", "red"):
        build = repository / "output" / "build" / "cv" / palette
        build.mkdir(parents=True, exist_ok=True)
        name = f"Zihao_2026_{palette}"
        command = [
            engine,
            "-interaction=nonstopmode",
            "-halt-on-error",
            "-no-shell-escape",
            f"-output-directory={build}",
            f"-jobname={name}",
            f"cv_{palette}.tex",
        ]
        for _ in range(2):
            result = subprocess.run(
                command, cwd=source, env=environment,
                stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
            )
            if result.returncode:
                raise SystemExit(result.stdout)
        destination = source.parent / f"{name}.pdf"
        shutil.copyfile(build / f"{name}.pdf", destination)
        print(destination.relative_to(repository))
    red = source.parent / "Zihao_2026_red.pdf"
    for copy in (source / "cv_4.pdf", source.parent / "Zihao_2026.pdf", repository / "Zihao_2026.pdf"):
        shutil.copyfile(red, copy)
        print(copy.relative_to(repository))


if __name__ == "__main__":
    main()
