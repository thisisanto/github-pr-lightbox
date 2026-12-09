# GitHub PR Lightbox

A Chrome extension that opens screenshots and videos in GitHub pull requests in a lightbox, instead of replacing the PR page with the raw image.

By default, clicking an image in a PR description takes over the tab, so you lose your place. With this extension, the image opens over the page, and you can page through every image and video in the PR with the arrow keys.

## Features

- Click an image in a PR description or comment to open it in a lightbox.
- Move between images and videos with **←** / **→** or the on-screen arrows. It wraps around at the ends.
- Close with **Esc**, the **×** button, or a click outside the image.
- Videos play in the lightbox when you reach them with the arrows.
- **Cmd/Ctrl-click** still opens an image in a new tab.
- Badges and images that link to other pages keep working as normal links.
- No permissions, no network requests, no tracking: one content script on `github.com`.

## Install

The extension isn't on the Chrome Web Store, so you load it from source:

1. Clone this repo:
   ```bash
   git clone https://github.com/thisisanto/github-pr-lightbox.git
   ```
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the cloned `github-pr-lightbox` folder.
4. Refresh any PR tabs that were already open.

To update, run `git pull` and click the reload icon on the extension's card in `chrome://extensions`.

It also works in other Chromium browsers (Arc, Brave, Edge) that can load unpacked extensions.

## How it works

`content.js` catches clicks on images inside GitHub's rendered markdown (`.markdown-body`) on `/pull/<n>` pages. It stops the click from following the link and shows the image in an overlay. The gallery is every uploaded image and video on the PR, in page order. Emoji and images that link somewhere other than the image itself are left alone.

## Files

| File            | Purpose                                     |
| --------------- | ------------------------------------------- |
| `manifest.json` | Manifest V3; one content script, no permissions |
| `content.js`    | Click handling, gallery and keyboard navigation |
| `lightbox.css`  | Overlay styles                              |

## License

MIT
