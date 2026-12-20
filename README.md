# Yuchen Wu's Personal Homepage

[English](README.md) | [简体中文](README_zh-CN.md)

![Last Commit](https://img.shields.io/github/last-commit/yuchenwu73/yuchenwu73.github.io)
![License](https://img.shields.io/github/license/yuchenwu73/yuchenwu73.github.io)

## About

This is the source code for my personal academic homepage, hosted at [https://yuchenwu73.github.io](https://yuchenwu73.github.io).

## Content and preview

The [English homepage](index.html) and [Chinese homepage](zh/index.html) show the profile and contact links even when JavaScript is disabled. Publications immediately follow the profile, with preprints listed separately.

- Update education, research interests, papers, projects, competitions and awards in [contents/](contents/). Keep the English and Chinese files in sync.
- For publications, preprints and projects, use the same complete overview or architecture diagram for the image and its enclosing link. The image alt text doubles as its caption. Put PDFs in [paper/](paper/). Keep an entry’s citation ID unique and match the ID on its BibTeX button.
- The footer shows the newest valid `Last-Modified` timestamp from the page and its Markdown files. On GitHub Pages this reflects the published build. If no timestamps are available, the date stays hidden. The copyright year follows the calendar. Both dates use Beijing time and require no manual edits or GitHub API requests.
- Homepage styles, local icons and interactions live in [static/](static/). See [DESIGN.md](DESIGN.md) for responsive layout and interaction details.
- The [EOMentor](eomentor/) and [GeoBox-R1](geobox-r1/) project pages have their own layouts.

From the repository root, run the static server so that absolute paths and Markdown requests resolve correctly.

```bash
python3 scripts/preview-homepage.py
```

Check [English](http://127.0.0.1:4173/) and [Chinese](http://127.0.0.1:4173/zh/) in a browser. Refresh after edits and press `Ctrl+C` to stop. The preview uses only the Python 3.9+ standard library.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

This website is built upon the excellent work of the following projects and individuals:

- **Original Template**: [Sen Li's Academic Homepage Template](https://github.com/senli1073/senli1073.github.io) - A clean and elegant academic personal website template with Markdown support
- **Bootstrap Theme**: [Start Bootstrap - New Age](https://github.com/StartBootstrap/startbootstrap-new-age) - Theme used in the original design
- **Special Thanks**: Sen Li for creating and sharing the original template that made this website possible
