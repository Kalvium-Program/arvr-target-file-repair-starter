# Target File Repair Starter

Find out why a MindAR page does not reach its target file, then fix the path.

1. Get the files. Run `git clone https://github.com/Kalvium-Program/arvr-target-file-repair-starter.git`. If you do not have Git, select **Code > Download ZIP** on this page and extract it. No GitHub account is needed.
2. In VS Code, choose **File > Open Folder** and open the `arvr-target-file-repair-starter` folder. You should see `practice`, `assignment`, `cards`, `targets`, `shell` and `vendor`.
3. Start a local server in this folder:
   - **Live Server:** right-click `practice/index.html` and choose **Open with Live Server**.
   - **Python:** run `python3 -m http.server 8000` (on Windows, `py -m http.server 8000`). Then open `http://localhost:8000/practice/`.
4. Use Chrome or Edge.

| Folder | What it holds | Edit it? |
|---|---|---|
| `practice` | The showroom page used in the lesson | Only the `imageTargetSrc` path |
| `assignment` | Three trail station pages | Only the `imageTargetSrc` path in each page |
| `cards` | The pictures people scan | No |
| `targets` | The `.mind` files made from those pictures | No |
| `shell`, `vendor` | Test controls, A-Frame 1.6.0 and MindAR 1.2.5 | No |

Each file in `targets` was compiled from the card with the same name in `cards`. Do not move, rename or copy files.

The pages run real MindAR on a prepared picture of the card. They do not test a real camera or print. Nothing is uploaded.

The card artwork is original Kalvium course material. A-Frame and MindAR are included with their MIT licences.
