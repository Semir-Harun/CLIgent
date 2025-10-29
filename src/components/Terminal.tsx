import { useState, useRef, useEffect } from 'react'

interface TerminalLine {
  id: string
  type: 'command' | 'output' | 'error'
  content: string
  timestamp: Date
}

export default function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: '1',
      type: 'output',
      content: 'Welcome to CLIgent Terminal',
      timestamp: new Date()
    },
    {
      id: '2', 
      type: 'output',
      content: 'Type commands below to interact with your system',
      timestamp: new Date()
    }
  ])
  const [currentCommand, setCurrentCommand] = useState('')
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [isLoading, setIsLoading] = useState(false)
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [lines])

  const executeCommand = async (command: string) => {
    if (!command.trim()) return

    const commandId = Date.now().toString()
    const newCommandLine: TerminalLine = {
      id: commandId,
      type: 'command',
      content: `$ ${command}`,
      timestamp: new Date()
    }

    setLines(prev => [...prev, newCommandLine])
    setCommandHistory(prev => [...prev, command])
    setHistoryIndex(-1)
    setCurrentCommand('')
    setIsLoading(true)

    // Simulate command execution
    try {
      // Mock command processing
      let output = ''
      let type: 'output' | 'error' = 'output'
      
      switch (command.toLowerCase()) {
        case 'ls':
        case 'dir':
          output = 'src/\npublic/\npackage.json\nREADME.md\ntailwind.config.ts\nvite.config.ts'
          break
        case 'pwd':
          output = '/workspace/CLIgent'
          break
        case 'whoami':
          output = 'developer'
          break
        case 'date':
          output = new Date().toLocaleString()
          break
        case 'clear':
          setLines([])
          setIsLoading(false)
          return
        case 'help':
          output = 'Available commands:\n- ls/dir: List files\n- pwd: Print working directory\n- whoami: Current user\n- date: Current date/time\n- clear: Clear terminal\n- git status: Git repository status\n- npm install: Install dependencies\n- npm run dev: Start development server'
          break
        case 'git status':
          output = 'On branch main\nYour branch is up to date with \'origin/main\'.\n\nChanges not staged for commit:\n  modified:   README.md\n  modified:   src/App.tsx'
          break
        case 'npm install':
          output = 'Installing dependencies...\n✓ react@18.3.1\n✓ react-dom@18.3.1\n✓ vite@5.4.10\n✓ tailwindcss@3.4.14\nInstallation complete!'
          break
        case 'npm run dev':
          output = '> cligent@0.1.0 dev\n> vite\n\n  ➜  Local:   http://localhost:5173/\n  ➜  Network: use --host to expose\n\nServer running in development mode'
          break
        default:
          if (command.startsWith('echo ')) {
            output = command.slice(5)
          } else {
            output = `Command not found: ${command}\nType 'help' for available commands`
            type = 'error'
          }
      }

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const outputLine: TerminalLine = {
        id: `${commandId}-output`,
        type,
        content: output,
        timestamp: new Date()
      }

      setLines(prev => [...prev, outputLine])
    } catch (error) {
      const errorLine: TerminalLine = {
        id: `${commandId}-error`,
        type: 'error',
        content: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: new Date()
      }
      setLines(prev => [...prev, errorLine])
    }

    setIsLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading) {
      executeCommand(currentCommand)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setCurrentCommand(commandHistory[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const newIndex = historyIndex === commandHistory.length - 1 ? -1 : historyIndex + 1
        setHistoryIndex(newIndex)
        setCurrentCommand(newIndex === -1 ? '' : commandHistory[newIndex])
      }
    }
  }

  const getLineStyle = (type: TerminalLine['type']) => {
    switch (type) {
      case 'command':
        return 'text-green-400 font-medium'
      case 'error':
        return 'text-red-400'
      case 'output':
      default:
        return 'text-gray-300 dark:text-gray-400'
    }
  }

  return (
    <div className="h-[70vh] bg-gray-900 dark:bg-black text-green-400 rounded-lg border border-gray-700 dark:border-gray-600 font-mono text-sm">
      <div className="p-4 border-b border-gray-700 dark:border-gray-600 bg-gray-800 dark:bg-gray-900 rounded-t-lg">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-gray-400 text-xs ml-2">Terminal - CLIgent</span>
        </div>
      </div>
      
      <div 
        ref={terminalRef}
        className="p-4 h-full overflow-auto space-y-1"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line) => (
          <div key={line.id} className={`whitespace-pre-wrap ${getLineStyle(line.type)}`}>
            {line.content}
          </div>
        ))}
        
        {isLoading && (
          <div className="text-gray-400 animate-pulse">Processing...</div>
        )}
        
        <div className="flex items-center gap-2">
          <span className="text-green-400">$</span>
          <input
            ref={inputRef}
            type="text"
            value={currentCommand}
            onChange={(e) => setCurrentCommand(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-white"
            placeholder={isLoading ? "Please wait..." : "Enter command..."}
            disabled={isLoading}
            autoFocus
          />
        </div>
      </div>
    </div>
  )
}