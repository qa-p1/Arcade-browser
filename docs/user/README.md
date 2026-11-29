# Arcade for your browser

The Arcade extension brings your Arcade apps to the web: right-click a picture, a link, a video, selected text or the
page, and choose what to do with it. It works in Chrome, Chromium, Edge, Brave, Vivaldi, Firefox, Zen and LibreWolf,
on Linux, Windows and macOS.

It needs **Arcade Tools** on the same computer. Tools installs the small Arcade helper that the extension talks to,
and the helper runs the actions in your apps. Nothing is sent anywhere else.

## Adding it

The easy way is from Arcade Tools: open **Everywhere**, find your browser under **Browsers** and click
**Add to <browser>**. Browsers never let a program add an extension by itself, so one step is left for you:

- **Firefox, Zen, LibreWolf:** the browser asks **Add Arcade?** Click **Add**. Done. It updates itself.
- **Chrome, Chromium, Edge, Brave, Vivaldi:** the browser opens a page with three steps: go to the extensions page
  (`chrome://extensions`, `edge://extensions`, `brave://extensions` or `vivaldi://extensions`; the page has a Copy
  button for it), turn on **Developer mode**, click **Load unpacked** and paste the folder path Tools copied for you.

Tools then shows **Connected** for that browser.

### By hand

Download the files from <https://github.com/qa-p1/Arcade-browser/releases/latest>:

- Chromium browsers: unzip `Arcade-browser-chromium-<version>.zip` into a folder you'll keep, then follow the three
  steps above with that folder. To update, unzip the new version over the same folder and press the extension's
  reload button on the extensions page.
- Firefox, Zen, LibreWolf: open `Arcade-browser-firefox-<version>.xpi` in the browser (drag it onto a window) and
  click **Add**.

## Using it

- **Right-click** a picture, link, video, audio, selected text, the page or a PDF and choose **Arcade**. Your pinned
  actions and the best matches come first; the rest are in groups, and **More…** opens the search.
- **Selected amounts and dates** show their answer right in the menu: select "5 mi", "12 USD", "6*7" or a date and
  the Arcade entry reads "Arcade: 5 mi = 8.05 km". This needs Arcade Box running.
- **Send to my devices** (with Arcade Clipboard) lists the devices your clip goes to.
- **On YouTube** (and other video sites the Arcade catalog lists) a **Download** button sits under the video, with
  Box's full download form: video or audio, quality, format, subtitles. It remembers your last choice.
- **Pointing at a picture** shows a small Arcade button with the picture actions (turn it off in the settings).
- **The Arcade button** in the toolbar (or **Alt+Shift+X**) searches every action of every app, including ones that
  need nothing (calculator, password, QR for this page), and lists your recent jobs.
- **In the address bar,** type `a`, a space and what you want ("a qr"), then Enter.
- **Finished downloads** get a notification with what Arcade can do with the file.

## Settings

Right-click the Arcade button → **Options** (Firefox: **Manage extension** → **Preferences**): the buttons on sites,
the button over pictures, download notifications, where results go, pinned actions, and **Test connection**, which
says whether Arcade answers and, if not, what to fix.

## If it says "not connected"

1. Make sure Arcade Tools is installed and has been opened once.
2. In Tools, open **Everywhere** and check the Arcade helper is running (click **Start** if not).
3. In the extension's settings, click **Test connection**.

On Linux, browsers installed as a Flatpak or Snap are sandboxed and can't start the helper; use the browser's
regular package. Removing Arcade Tools removes the helper and its browser connections; remove the extension from the
browser's extensions page.
