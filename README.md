# Vakaris Jonas Jankauskas: Portfolio

My personal portfolio website. It shows all my projects in one place, with links to their code and downloads.

**Open the website:** https://vakajank-cy.github.io/vakajank-cy-github-io/

GitHub: [@Vakajank-cy](https://github.com/Vakajank-cy)

## App Store

**https://vakajank-cy.github.io/vakajank-cy-github-io/store/**: all my apps in one place, with a download button that picks the right file for your computer (Windows, Mac, Linux, Android or the browser).

The list is built from the newest GitHub release of every app by the [Update App Store](.github/workflows/store.yml) workflow, every 4 hours. To add an app, add it to [`store/apps.config.json`](store/apps.config.json) and draw its logo in [`scripts/build-icons.py`](scripts/build-icons.py), which makes `store/icons/<id>.png`.

## Swan Lagoon, my own font

**https://vakajank-cy.github.io/vakajank-cy-github-io/swan/**: an elegant serif for titles, with Lithuanian, English and Russian letters. Free under the SIL Open Font License ([`swan/OFL.txt`](swan/OFL.txt)).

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
| Creative tools | [Prism](https://github.com/Vakajank-cy/prism) (photo editor), [Frameline](https://github.com/Vakajank-cy/frameline) (video editor), [Beat Maker](https://github.com/Vakajank-cy/beat-maker) (beats in the browser), [Swan Lagoon](swan/) (my own font) |
| For Windows and my home PC | [Amber](https://github.com/Vakajank-cy/amber) (Mac-style shell), [Keeper](https://github.com/Vakajank-cy/keeper) (backups), [Nova Setup](https://github.com/Vakajank-cy/nova-setup) (installer), [Control Center](https://github.com/Vakajank-cy/control-center) (home PC dashboard), [Veil](https://github.com/Vakajank-cy/veil) (VPN with ad blocker), [FixKit](https://github.com/Vakajank-cy/servisas) (optimizer and repair), [Zipbox](https://github.com/Vakajank-cy/pakas) (archives) |
| Everyday apps | [Cheaper](https://github.com/Vakajank-cy/pigiau) (grocery prices), [Recall](https://github.com/Vakajank-cy/recall) (study flashcards), [Hello Russian](https://github.com/Vakajank-cy/hello-russian) (learn Russian), [Family Chat](https://github.com/Vakajank-cy/family-chat) (private chat at home), [Startup Lab](https://github.com/Vakajank-cy/startup-lab) (business idea calculator), [LithuaniaTV](https://github.com/Vakajank-cy/LithuaniaTV) (TV and radio), [Wave](https://github.com/Vakajank-cy/Wave) (music player), [FishBite](https://github.com/Vakajank-cy/kibimas) (fishing), [Pedal](https://github.com/Vakajank-cy/mynk) (bike maps), [Pulse](https://github.com/Vakajank-cy/pulsas) (phone health) |
| Games | [Roads of Europe](https://github.com/Vakajank-cy/europos-keliai) (transport simulator), [Dare You](https://github.com/Vakajank-cy/drasiai) (Truth or Dare), [Party Quiz](https://github.com/Vakajank-cy/party-quiz) (TV quiz with phones), [Code Quest](https://github.com/Vakajank-cy/code-quest) (learn to code), [Tiny Tycoon](https://github.com/Vakajank-cy/tiny-tycoon) (business simulator), [New Year Show](https://github.com/Vakajank-cy/new-year-show) (countdown and fireworks on the TV), [Couch Kart](https://github.com/Vakajank-cy/couch-kart) (racing with phones as wheels), [Draw & Guess](https://github.com/Vakajank-cy/draw-and-guess) (drawing game) |
| Radio and stories | [10 FM](https://github.com/Vakajank-cy/10fm) (my radio station), [10](https://github.com/Vakajank-cy/10-app) (phone app for 10 FM, 10 TV and Control Center), [Room 404](https://github.com/Vakajank-cy/room-404) (light novel), [Depeche Mode Radio](https://github.com/Vakajank-cy/Depechemoderadio), Intelligent Stories (YouTube) |

## Play in the browser

[Code Quest](https://vakajank-cy.github.io/vakajank-cy-github-io/play/code-quest/), [Tiny Tycoon](https://vakajank-cy.github.io/vakajank-cy-github-io/play/tiny-tycoon/), [Beat Maker](https://vakajank-cy.github.io/vakajank-cy-github-io/play/beat-maker/), [Hello Russian](https://vakajank-cy.github.io/vakajank-cy-github-io/play/hello-russian/) and [Startup Lab](https://vakajank-cy.github.io/vakajank-cy-github-io/play/startup-lab/) run from the `play` folder. Their source is in their own repositories; after a new version, copy its `index.html` here.

## How it is built

One file, `index.html`, with plain HTML, CSS and a little JavaScript. It works on phones, tablets and computers, in light and dark mode. App versions update by themselves from `store/apps.json`. After changing `index.html`, run `python3 scripts/build-lang.py` to make the Lithuanian and Russian pages.

## License

[MIT](LICENSE). The Swan Lagoon font is under the [SIL Open Font License](swan/OFL.txt).
