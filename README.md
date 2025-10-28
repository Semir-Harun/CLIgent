# ⚡ CLIgent

> 🤖 Your intelligent developer agent for the command line.

CLIgent transforms your terminal into an AI-powered productivity hub — powered by Gemini or your preferred LLM. It gives you a chat interface, file explorer, terminal, and Git support — all in one modern web UI that runs locally.

---

## 🧠 Features

- 💬 Chat with Gemini (or any LLM)
- 💻 Integrated Terminal
- 🗂 File System Explorer
- 🧠 Memory + Chat History
- 🔄 Git Commit & Branch UI
- 🔧 Auto commands via prompt (e.g. `/commit`, `/test`)
- 📱 Mobile-ready and responsive

---

## 🛠 Tech Stack

- Vite + React (Web UI)
- Tailwind CSS (styling)
- Node.js (backend / local bridge)
- Gemini CLI (or your own agent backend)

---

## 🚀 Getting Started

> Option A: Start fresh with CLIgent (recommended)

1. Create a new repository named `CLIgent` on GitHub.
2. Clone it locally into an empty folder.
3. Add the files from this repo, then push.

> Option B: Learn from Gemini-CLI-UI (optional)

- Clone the upstream project locally to study structure:
  - `git clone https://github.com/cruzyjapan/Gemini-CLI-UI.git cligent`
  - `cd cligent && rm -rf .git && git init`
  - Rebrand references (see Rebranding Guide below) and push to your new repo.

### Local setup

1. Install dependencies (after you set up the app code):
   - Node.js 18+ recommended
2. Copy env file and set keys:
   - Copy `.env.example` to `.env`
   - Set `GEMINI_API_KEY` or `AGENT_BACKEND_URL`
3. Start the dev server (once the app scaffold is added):
   - `npm install`
   - `npm run dev`
4. Visit http://localhost:5173

> Note: This repository currently includes documentation and setup scaffolding. Add your app code next (e.g., Vite + React + Tailwind). If you want, you can ask me to scaffold it for you.

---

## 🎨 Rebranding Guide

When adapting from Gemini-CLI-UI:

- Rename all user-facing strings:
  - "Gemini CLI UI" → "CLIgent"
- Rename internal identifiers to avoid collisions and be unique:
  - Variables, package names, component names, env prefixes, etc.
- Update visuals:
  - Favicon/title (e.g., `index.html`/`vite.config.ts`)
  - Colors/fonts (Tailwind config)
  - Logo (optional — see Branding section)

---

## 📸 GitHub Presentation Checklist

- 📝 Clean `README.md` (this file)
- 📷 Add screenshots to `assets/screenshots/` and embed below
- 🎥 Optional: short GIF demo of chat/terminal (drop in `assets/`)
- 🧩 Add GitHub Topics: `gemini`, `cli`, `ai-agent`, `terminal`, `developer-tools`, `productivity`
- 📄 Add MIT License (provided)
- 📦 Add `CONTRIBUTING.md` (provided)

### Screenshots

> Place your screenshots in `assets/screenshots/` and reference them here.

- Chat view: `assets/screenshots/chat.png`
- Terminal: `assets/screenshots/terminal.png`
- File explorer: `assets/screenshots/files.png`

---

## 🧱 Roadmap

- Modular Agent API (adapters for Gemini, Claude, GPT, local models)
- CLI plugin system (command parsers and auto actions)
- Improved terminal stability and multiplexing
- Persistent memory and project-aware context
- Clean, professional UX with Tailwind + shadcn/ui

---

## 🧰 Development

- Linting/formatting: Prettier + ESLint (optional — can be added)
- Testing: Vitest/RTL (optional — can be added)
- CI: GitHub Actions for lint/test/build (optional — can be added)

> Want this wired up? Ask and I’ll add it.

---

## 📄 License

MIT — see `LICENSE`.

---

## 🙏 Acknowledgement

Inspired by Gemini-CLI-UI by @cruzyjapan.

---

## 🤝 Contributing

See `CONTRIBUTING.md`. PRs, issues, and discussions welcome.

---

## 🧭 Quick Commands (optional)

> Use these once the app scaffold exists.

- Install deps: `npm install`
- Dev server: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`

---

## 📌 Need help?

I can:
- Scaffold Vite + React + Tailwind
- Create a CLIgent logo and basic theme
- Add an agent backend wrapper (Gemini + OpenAI-compatible)
- Set up CI, linting, tests, and release workflows
