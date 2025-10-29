import { useState } from 'react'

interface GitFile {
  path: string
  status: 'modified' | 'added' | 'deleted' | 'untracked'
}

interface GitBranch {
  name: string
  current: boolean
  remote?: string
}

const mockGitStatus: GitFile[] = [
  { path: 'README.md', status: 'modified' },
  { path: 'src/App.tsx', status: 'modified' },
  { path: 'src/components/ThemeToggle.tsx', status: 'added' },
  { path: 'src/hooks/useTheme.tsx', status: 'added' },
  { path: 'assets/screenshots/README.md', status: 'untracked' },
]

const mockBranches: GitBranch[] = [
  { name: 'main', current: true, remote: 'origin/main' },
  { name: 'feature/theme-toggle', current: false },
  { name: 'feature/file-explorer', current: false },
]

function StatusIcon({ status }: { status: GitFile['status'] }) {
  const iconConfig = {
    modified: { color: 'text-yellow-500', icon: 'M' },
    added: { color: 'text-green-500', icon: 'A' },
    deleted: { color: 'text-red-500', icon: 'D' },
    untracked: { color: 'text-blue-500', icon: '?' },
  }

  const config = iconConfig[status]

  return (
    <span className={`${config.color} font-mono text-sm font-bold w-4 inline-block`}>
      {config.icon}
    </span>
  )
}

export default function GitIntegration() {
  const [commitMessage, setCommitMessage] = useState('')
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set())
  const [currentBranch, setCurrentBranch] = useState('main')
  const [newBranchName, setNewBranchName] = useState('')
  const [isCommitting, setIsCommitting] = useState(false)

  const handleFileToggle = (filePath: string) => {
    const newSelected = new Set(selectedFiles)
    if (newSelected.has(filePath)) {
      newSelected.delete(filePath)
    } else {
      newSelected.add(filePath)
    }
    setSelectedFiles(newSelected)
  }

  const handleSelectAll = () => {
    if (selectedFiles.size === mockGitStatus.length) {
      setSelectedFiles(new Set())
    } else {
      setSelectedFiles(new Set(mockGitStatus.map(f => f.path)))
    }
  }

  const handleCommit = async () => {
    if (!commitMessage.trim() || selectedFiles.size === 0) return

    setIsCommitting(true)
    
    // Simulate git commit
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log('Committing files:', Array.from(selectedFiles))
    console.log('Commit message:', commitMessage)
    
    // Reset form
    setCommitMessage('')
    setSelectedFiles(new Set())
    setIsCommitting(false)
    
    // In a real implementation, this would trigger a refresh of git status
    alert(`Successfully committed ${selectedFiles.size} file(s) with message: "${commitMessage}"`)
  }

  const handleCreateBranch = async () => {
    if (!newBranchName.trim()) return

    // Simulate branch creation
    await new Promise(resolve => setTimeout(resolve, 500))
    
    console.log('Creating branch:', newBranchName)
    setCurrentBranch(newBranchName)
    setNewBranchName('')
    
    alert(`Created and switched to branch: ${newBranchName}`)
  }

  const handleSwitchBranch = (branchName: string) => {
    setCurrentBranch(branchName)
    console.log('Switched to branch:', branchName)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[70vh]">
      {/* Left Column: Status & Commit */}
      <div className="space-y-4">
        {/* Git Status */}
        <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/60">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Working Directory</h3>
            <button
              onClick={handleSelectAll}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              {selectedFiles.size === mockGitStatus.length ? 'Deselect All' : 'Select All'}
            </button>
          </div>
          
          <div className="space-y-2 max-h-48 overflow-auto">
            {mockGitStatus.map((file) => (
              <div key={file.path} className="flex items-center gap-3 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                <input
                  type="checkbox"
                  checked={selectedFiles.has(file.path)}
                  onChange={() => handleFileToggle(file.path)}
                  className="w-4 h-4"
                />
                <StatusIcon status={file.status} />
                <span className="text-sm font-mono text-gray-700 dark:text-gray-300 flex-1">{file.path}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">{file.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Commit Section */}
        <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/60">
          <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">Commit Changes</h3>
          
          <div className="space-y-3">
            <textarea
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              placeholder="Enter commit message..."
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 h-20 resize-none"
              disabled={isCommitting}
            />
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {selectedFiles.size} file(s) selected
              </span>
              <button
                onClick={handleCommit}
                disabled={!commitMessage.trim() || selectedFiles.size === 0 || isCommitting}
                className={`px-4 py-2 rounded font-medium transition-colors ${
                  !commitMessage.trim() || selectedFiles.size === 0 || isCommitting
                    ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                {isCommitting ? 'Committing...' : 'Commit'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Branches */}
      <div className="space-y-4">
        {/* Current Branch */}
        <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/60">
          <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">Current Branch</h3>
          <div className="flex items-center gap-2 p-3 bg-green-100 dark:bg-green-900/30 rounded">
            <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-mono text-green-800 dark:text-green-200">{currentBranch}</span>
          </div>
        </div>

        {/* Branch Management */}
        <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/60">
          <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">Branch Management</h3>
          
          {/* Create New Branch */}
          <div className="mb-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={newBranchName}
                onChange={(e) => setNewBranchName(e.target.value)}
                placeholder="feature/new-feature"
                className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              />
              <button
                onClick={handleCreateBranch}
                disabled={!newBranchName.trim()}
                className={`px-3 py-2 rounded font-medium transition-colors ${
                  !newBranchName.trim()
                    ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Create
              </button>
            </div>
          </div>

          {/* Branch List */}
          <div className="space-y-2 max-h-48 overflow-auto">
            {mockBranches.map((branch) => (
              <div
                key={branch.name}
                className={`flex items-center justify-between p-2 rounded cursor-pointer transition-colors ${
                  branch.current
                    ? 'bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
                onClick={() => !branch.current && handleSwitchBranch(branch.name)}
              >
                <div className="flex items-center gap-2">
                  {branch.current && (
                    <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                  <span className={`font-mono text-sm ${branch.current ? 'font-semibold text-green-800 dark:text-green-200' : 'text-gray-700 dark:text-gray-300'}`}>
                    {branch.name}
                  </span>
                </div>
                {branch.remote && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">↔ {branch.remote}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}