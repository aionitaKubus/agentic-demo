# Vibe coding vs agentic coding: demo repo

## Setup
- Node 20 or newer
- VS Code with GitHub Copilot Chat (use Agent mode), and/or Claude Code
- Open the ROOT of this repo: `code .` or run `claude` here

    git clone <this repo>
    cd agentic-demo
    npm test        # expected: 1 pass, 2 failures (on purpose)

## During the session
Prompts for every demo are in `demos/`.
Only pull when the presenter says so:

    git stash -u
    git pull

Then restart your agent so it reads the new files
(Claude Code: /exit and run claude again; VS Code: Ctrl+Shift+P, "Developer: Reload Window").
