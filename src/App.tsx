import { useState } from 'react'
import Chat from './components/Chat'
import ThemeToggle from './components/ThemeToggle'
import FileExplorer from './components/FileExplorer'
import Terminal from './components/Terminal'
import GitIntegration from './components/GitIntegration'
import KeyboardShortcuts from './components/KeyboardShortcuts'
import { useTheme } from './hooks/useTheme'

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        active 
          ? 'bg-brand text-white' 
          : 'bg-gray-800 dark:bg-gray-200 text-gray-300 dark:text-gray-700 hover:bg-gray-700 dark:hover:bg-gray-300'
      }`}
    >
      {label}
    </button>
  )
}

function Placeholder({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-gray-900/60">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  )
}

export function App() {
  const [tab, setTab] = useState<'Chat' | 'Terminal' | 'Files' | 'Git'>('Chat')
  const { toggleTheme } = useTheme()

  const shortcuts = [
    { key: 'Ctrl+1', description: 'Switch to Chat', action: () => setTab('Chat') },
    { key: 'Ctrl+2', description: 'Switch to Terminal', action: () => setTab('Terminal') },
    { key: 'Ctrl+3', description: 'Switch to Files', action: () => setTab('Files') },
    { key: 'Ctrl+4', description: 'Switch to Git', action: () => setTab('Git') },
    { key: 'Ctrl+Shift+T', description: 'Toggle Theme', action: toggleTheme },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <header className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/60">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
          <img src="/favicon.svg" alt="CLIgent" className="h-6 w-6" />
          <h1 className="text-lg font-semibold">CLIgent</h1>
          <nav className="ml-auto flex gap-2 items-center">
            {(['Chat', 'Terminal', 'Files', 'Git'] as const).map((label) => (
              <TabButton key={label} label={label} active={tab === label} onClick={() => setTab(label)} />
            ))}
            <div className="ml-2">
              <ThemeToggle />
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {tab === 'Chat' && <Chat />}
        {tab === 'Terminal' && <Terminal />}
        {tab === 'Files' && <FileExplorer />}
        {tab === 'Git' && <GitIntegration />}

        <section className="mt-6 text-sm text-gray-600 dark:text-gray-400">
          <p>
            This is an early scaffold. Connect your preferred LLM backend (Gemini, OpenAI-compatible, Claude, local) and
            build features incrementally.
          </p>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-8 text-xs text-gray-500 dark:text-gray-400">
        <p>
          © 2025 YOUR_NAME — MIT License. Inspired by Gemini-CLI-UI by @cruzyjapan. Rename env/identifiers to avoid
          collisions.
        </p>
      </footer>

      <KeyboardShortcuts shortcuts={shortcuts} />
    </div>
  )
}
