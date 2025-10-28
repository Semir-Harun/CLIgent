import { useState } from 'react'

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        active ? 'bg-brand text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
      }`}
    >
      {label}
    </button>
  )
}

function Placeholder({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-6 border border-gray-800 rounded-xl bg-gray-900/60">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-400">{description}</p>
    </div>
  )
}

export function App() {
  const [tab, setTab] = useState<'Chat' | 'Terminal' | 'Files' | 'Git'>('Chat')

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-800 bg-gray-900/60">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
          <img src="/favicon.svg" alt="CLIgent" className="h-6 w-6" />
          <h1 className="text-lg font-semibold">CLIgent</h1>
          <nav className="ml-auto flex gap-2">
            {(['Chat', 'Terminal', 'Files', 'Git'] as const).map((label) => (
              <TabButton key={label} label={label} active={tab === label} onClick={() => setTab(label)} />
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {tab === 'Chat' && (
          <Placeholder title="Chat" description="Chat UI with memory and slash commands will appear here." />
        )}
        {tab === 'Terminal' && (
          <Placeholder title="Terminal" description="A web terminal connected to your local shell will appear here." />
        )}
        {tab === 'Files' && (
          <Placeholder title="Files" description="Browse and edit files in your project workspace." />
        )}
        {tab === 'Git' && <Placeholder title="Git" description="Commit, branch, and sync changes visually." />}

        <section className="mt-6 text-sm text-gray-400">
          <p>
            This is an early scaffold. Connect your preferred LLM backend (Gemini, OpenAI-compatible, Claude, local) and
            build features incrementally.
          </p>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-8 text-xs text-gray-500">
        <p>
          © 2025 YOUR_NAME — MIT License. Inspired by Gemini-CLI-UI by @cruzyjapan. Rename env/identifiers to avoid
          collisions.
        </p>
      </footer>
    </div>
  )
}
