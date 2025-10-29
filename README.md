# ⚡ CLIgent

![MIT License](https://img.shields.io/github/license/Semir-Harun/CLIgent)
![Open Issues](https://img.shields.io/github/issues/Semir-Harun/CLIgent)
![Stars](https://img.shields.io/github/stars/Semir-Harun/CLIgent?style=social)

> 🤖 Your intelligent developer agent for the command line.

CLIgent transforms your terminal into an AI-powered productivity hub — powered by Gemini or your preferred LLM. It gives you a chat interface, file explorer, terminal, and Git support — all in one modern web UI that runs locally.

---

## 🧠 Features

- 💬 **Smart Chat Interface** - Conversation with Gemini/OpenAI/Claude with session persistence
- 💻 **Integrated Terminal** - Full-featured web terminal with command history
- 🗂 **File System Explorer** - Browse, edit, and manage project files
- 🔄 **Git Integration** - Visual commit, branch management, and status tracking
- 🧠 **Session Memory** - Persistent chat history with session management
- 🎨 **Theme Toggle** - Dark/light mode with system preference detection
- 🔧 **Multi-Model Support** - Switch between AI providers and models
- 📱 **Responsive Design** - Mobile-ready and fully responsive
- 💾 **Local Storage** - Settings and sessions preserved across browser sessions

---

## 🛠 Tech Stack

- **Frontend**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS with dark mode support
- **Backend**: Node.js + Express (local bridge)
- **AI Integration**: Gemini, OpenAI-compatible APIs
- **Storage**: LocalStorage for sessions and preferences
- **Icons**: Heroicons (built-in SVG icons)

---

## 🖼 Preview

### Chat with Gemini
![Chat Interface](assets/screenshots/chat.png)
*Intelligent conversations with your AI assistant*

### File Explorer View
![File Explorer](assets/screenshots/file-explorer.png)
*Navigate and manage your project files*

### Terminal Command
![Terminal](assets/screenshots/terminal.png)
*Integrated terminal for command execution*

### Git Branch Action
![Git Integration](assets/screenshots/git-branch.png)
*Seamless Git operations and branch management*

### Demo GIF
![CLIgent Demo](assets/demo/cligent-demo.gif)
*See CLIgent in action*

---

## 📋 Feature Details

### 💬 Chat Interface
- Multi-provider support (Gemini, OpenAI, Claude)
- Session persistence with auto-save
- Chat history sidebar with session management
- Real-time conversation threading
- Model selection and configuration

### 💻 Terminal Integration  
- Interactive web terminal with full command support
- Command history navigation (↑/↓ arrows)
- Built-in commands: `ls`, `pwd`, `git status`, `npm install`, etc.
- Simulated command execution with realistic output
- Terminal session persistence

### 🗂 File Explorer
- Hierarchical file tree navigation
- File type icons and syntax highlighting
- Expandable folder structure
- File preview and editing capabilities (planned)
- Project-aware file management

### 🔄 Git Integration
- Visual git status with file change indicators
- Interactive staging and commit workflow
- Branch creation and switching
- Commit history and branch management
- Integration with terminal git commands

### 🎨 Theme System
- Automatic dark/light mode detection
- Manual theme toggle with persistence
- System preference synchronization
- Consistent theming across all components
- Smooth transitions and animations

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

### ✅ Completed
- ✅ Theme toggle (dark/light mode)
- ✅ Enhanced model switcher (Gemini/OpenAI/Claude)
- ✅ Session persistence and management
- ✅ File explorer with tree navigation
- ✅ Interactive terminal with command history
- ✅ Git integration with visual branch management
- ✅ Responsive design improvements

### 🚧 In Progress
- 🔄 Real backend integration for terminal commands
- 🔄 File editing capabilities
- 🔄 Git operations (actual push/pull/commit)

### 📅 Future Enhancements
- 🔮 Modular Agent API (adapters for local models)
- 🧩 CLI plugin system (command parsers and auto actions)
- 🖥 Terminal multiplexing and session management  
- 🧠 Project-aware context and memory
- 🎨 Custom themes and UI customization
- 📊 Analytics and usage tracking
- 🚀 CI/CD integration with GitHub Actions
- 📦 NPM package distribution

---

## 🧰 Development

### Getting Started
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start both frontend and backend
npm run dev:all

# Build for production
npm run build

# Preview production build
npm run preview
```

### Project Structure
```
src/
├── components/          # React components
│   ├── Chat.tsx        # AI chat interface with sessions
│   ├── Terminal.tsx    # Interactive web terminal
│   ├── FileExplorer.tsx # File tree and editor
│   ├── GitIntegration.tsx # Git UI and operations
│   ├── ThemeToggle.tsx # Dark/light mode switch
│   └── SessionSidebar.tsx # Chat session management
├── hooks/              # Custom React hooks
│   └── useTheme.tsx   # Theme management
├── utils/              # Utility functions
│   └── sessionManager.ts # Session persistence
└── main.tsx           # App entry point
```

### Configuration
- **Environment**: Copy `.env.example` to `.env`
- **API Keys**: Set `GEMINI_API_KEY` or `OPENAI_API_KEY`
- **Theme**: System preference detection with manual override
- **Storage**: All settings saved to localStorage

### Optional Enhancements
- **Linting/Formatting**: ESLint + Prettier (can be added)
- **Testing**: Vitest + React Testing Library (can be added)
- **CI/CD**: GitHub Actions for automated testing/deployment (can be added)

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

### 🚀 Quick Start
1. **Clone the repository**
   ```bash
   git clone https://github.com/Semir-Harun/CLIgent.git
   cd CLIgent
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env and add your API keys
   ```

4. **Start development**
   ```bash
   npm run dev:all  # Starts both frontend and backend
   ```

### 🛠 Available Services
I can help you add:
- ✅ Enhanced UI components and theming
- ✅ Advanced session management
- ✅ Git integration and file management
- 🔄 Backend API integration
- 🔄 Real terminal command execution
- 🔄 Advanced file editing capabilities
- 🔄 CI/CD pipelines and deployment
- 🔄 Testing framework setup
- 🔄 Performance optimization

### 🎯 Production Ready Features
- Theme persistence and system integration
- Session management with localStorage
- Responsive design for all screen sizes
- Error handling and loading states
- Component-based architecture
- TypeScript for type safety
