# Medium Clone

A responsive, interactive Medium-inspired editorial web application built with semantic HTML5, modern CSS3, and vanilla JavaScript, paired with a standard-library Python Git commit automation utility.

## Features

- **Responsive Editorial Homepage**: Sticky header, mobile navigation drawer, Medium-inspired hero section with inline SVG illustration, and responsive footer.
- **Trending & Staff Picks**: Numbered trending grid (`01`–`06`), topic discovery cloud, and curated Staff Picks sidebar.
- **Live Search & Category Filtering**: Real-time filtering by title, subtitle, author, publication, or category (`For you`, `Technology`, `Programming`, `Design`, `AI`, `Productivity`, `Bookmarks`).
- **Article Reader Modal**: Full multi-paragraph reading view with scroll-based reading progress indicator, clap counter, and bookmark toggling.
- **Story Writer**: Compose and publish new stories directly into the feed with automatic read-time estimation and `localStorage` persistence.
- **Dark Mode**: Light/dark theme toggle persisted in `localStorage` and initialized from system preference.
- **Git Commit Automation (`git_commit_automation.py`)**: Standard-library Python script that detects real changes, blocks sensitive files/secrets, generates concise conventional commit messages from diffs, verifies created commits, and pushes only after explicit confirmation.

## Project Structure

```text
medium.com_clone/
├── index.html               # Semantic page layout, reader modal, and story writer modal
├── Style.css                # Design tokens, dark mode variables, and responsive layout
├── app.js                   # Feed rendering, search, filtering, reader, writer, and persistence
├── git_commit_automation.py # Safe Git staging, diff-based commit messages, and verification
├── data.txt                 # Existing repository data log
└── README.md                # Project documentation
```

## Running Locally

Open `index.html` directly in a browser, or serve the folder over HTTP:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Using `git_commit_automation.py`

Preview eligible changes without modifying the Git index:

```bash
python git_commit_automation.py --dry-run
```

Stage and commit specific modified files with an auto-generated or custom commit message:

```bash
python git_commit_automation.py --files index.html Style.css app.js
python git_commit_automation.py --files README.md -m "docs: update project documentation"
```

Push verified local commits (requires typing `yes` at the interactive prompt):

```bash
python git_commit_automation.py --push
```
