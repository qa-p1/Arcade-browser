# Changelog

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- The popup works from the keyboard: Enter opens the first match, marked ↵, and the arrow keys walk from the search
  through the actions and back.
- Copy says when it copied, and a popup action that fails (opening, pinning, cancelling, clearing) says why. Before,
  nothing happened.

### Changed
- Clear finished shows only when a job has finished.
- A text result is shown once in the job list, not twice.
- Closing the picture menu with Esc returns to the Arcade button.

### Fixed
- When a site sends a sign-in page in place of a picture, PDF or video, Arcade says so instead of handing the page to
  an app as if it were the file.
- A file whose size the site doesn't give is dropped as soon as it passes the limit, not after all of it is in memory.
- The button over pictures looks at the page once per frame at most while the pointer moves, and turning it off and on
  in Settings no longer leaves an old listener behind.

## [1.0.0]

The first release: your Arcade apps in Chrome, Chromium, Edge, Brave, Vivaldi, Firefox, Zen and LibreWolf. It needs
Arcade Tools 1.1.4 or later, which adds it to each browser from its Everywhere page.

### Added
- Right-click menus on pictures, links, PDFs, videos, audio, selected text and pages, filled from your apps' own
  actions: pinned and best matches first, the rest in groups, More… for everything.
- Live answers on selected amounts, quantities, sums and dates ("Arcade: 5 mi = 8.05 km"), from Arcade Box.
- Send to my devices lists the devices Arcade Clipboard sends to.
- The toolbar popup (Alt+Shift+X) searches every action of every app, runs it on typed text, this page, a picked file
  or nothing, and lists recent jobs with their progress; `a` and a space in the address bar does the same.
- A Download button under YouTube videos with Box's full download form, and an Arcade button over pictures.
- A notification for finished downloads with what Arcade can do with the file.
- Settings with Test connection; Arcade Tools shows Connected for each browser with the extension.
- Firefox, Zen and LibreWolf: the add-on is signed by Mozilla and updates itself from the latest release.
