# Vakaris Jonas Jankauskas: Portfolio

My personal portfolio website. It shows all my projects in one place, with links to their code and downloads.

**Open the website:** https://vakajank-cy.github.io/vakajank-cy-github-io/

GitHub: [@Vakajank-cy](https://github.com/Vakajank-cy)

## App Store

**https://vakajank-cy.github.io/vakajank-cy-github-io/store/**: all my apps in one place, with a download button that picks the right file for your computer (Windows, Mac, Linux, Android or the browser).

The list is built from the newest GitHub release of every app by the [Update App Store](.github/workflows/store.yml) workflow, every 4 hours. To add an app, add it to [`store/apps.config.json`](store/apps.config.json) and draw its logo in [`scripts/build-icons.py`](scripts/build-icons.py), which makes `store/icons/<id>.png`.

## Gulbė, my own font

**https://vakajank-cy.github.io/vakajank-cy-github-io/gulbe/**: an elegant serif for titles, with Lithuanian, English and Russian letters. Free under the SIL Open Font License ([`gulbe/OFL.txt`](gulbe/OFL.txt)).

## Featured projects

| Project | What it is |
|---|---|
| [Cadenza](https://github.com/Vakajank-cy/cadenza) | A free music studio like Logic Pro, for Windows, Mac and Linux |
| [Nova Studio](https://github.com/Vakajank-cy/nova-studio) | An Xcode-like IDE for Windows, Linux and Mac, with an AI code tutor |
| [Bridge](https://github.com/Vakajank-cy/bridge) | Remote screen sharing and control |
| [Islet](https://github.com/Vakajank-cy/Islet-WinIsland) | A Dynamic Island for Windows |

## More released projects

| Group | Projects |
|---|---|
| Creative tools | [Prism](https://github.com/Vakajank-cy/prism) (photo editor), [Frameline](https://github.com/Vakajank-cy/frameline) (video editor), [Gulbė](gulbe/) (my own font) |
| For Windows and my home PC | [Amber](https://github.com/Vakajank-cy/amber) (Mac-style shell), [Keeper](https://github.com/Vakajank-cy/keeper) (backups), [Nova Setup](https://github.com/Vakajank-cy/nova-setup) (installer), [Control Center](https://github.com/Vakajank-cy/control-center) (home PC dashboard), [Veil](https://github.com/Vakajank-cy/veil) (VPN with ad blocker), [Servisas](https://github.com/Vakajank-cy/servisas) (optimizer and repair), [Pakas](https://github.com/Vakajank-cy/pakas) (archives) |
| Everyday apps | [Pigiau](https://github.com/Vakajank-cy/pigiau) (grocery prices), [Recall](https://github.com/Vakajank-cy/recall) (study flashcards), [LithuaniaTV](https://github.com/Vakajank-cy/LithuaniaTV) (TV and radio), [Wave](https://github.com/Vakajank-cy/Wave) (music player), [Kibimas](https://github.com/Vakajank-cy/kibimas) (fishing), [Mynk](https://github.com/Vakajank-cy/mynk) (bike maps), [Pulsas](https://github.com/Vakajank-cy/pulsas) (phone health) |
| Games | [Europos Keliai](https://github.com/Vakajank-cy/europos-keliai) (transport simulator), [Drąsiai](https://github.com/Vakajank-cy/drasiai) (Truth or Dare) |
| Radio and stories | [10 FM](https://github.com/Vakajank-cy/10fm) (my radio station), [10](https://github.com/Vakajank-cy/10-app) (phone app for 10 FM, 10 TV and Control Center), [Room 404](https://github.com/Vakajank-cy/room-404) (light novel), [Depeche Mode Radio](https://github.com/Vakajank-cy/Depechemoderadio), Intelligent Stories (YouTube) |

## How it is built

One file, `index.html`, with plain HTML, CSS and a little JavaScript. It works on phones, tablets and computers, in light and dark mode. App versions update by themselves from `store/apps.json`. After changing `index.html`, run `python3 scripts/build-lang.py` to make the Lithuanian and Russian pages.

## License

[MIT](LICENSE). The Gulbė font is under the [SIL Open Font License](gulbe/OFL.txt).
