import { useState } from 'react'

interface FileNode {
  name: string
  type: 'file' | 'folder'
  children?: FileNode[]
  path: string
}

// Mock file structure for demonstration
const mockFileStructure: FileNode[] = [
  {
    name: 'src',
    type: 'folder',
    path: '/src',
    children: [
      { name: 'App.tsx', type: 'file', path: '/src/App.tsx' },
      { name: 'main.tsx', type: 'file', path: '/src/main.tsx' },
      { name: 'index.css', type: 'file', path: '/src/index.css' },
      {
        name: 'components',
        type: 'folder',
        path: '/src/components',
        children: [
          { name: 'Chat.tsx', type: 'file', path: '/src/components/Chat.tsx' },
          { name: 'ThemeToggle.tsx', type: 'file', path: '/src/components/ThemeToggle.tsx' },
        ]
      },
      {
        name: 'hooks',
        type: 'folder',
        path: '/src/hooks',
        children: [
          { name: 'useTheme.tsx', type: 'file', path: '/src/hooks/useTheme.tsx' },
        ]
      }
    ]
  },
  {
    name: 'public',
    type: 'folder',
    path: '/public',
    children: [
      { name: 'favicon.svg', type: 'file', path: '/public/favicon.svg' },
      { name: 'index.html', type: 'file', path: '/public/index.html' },
    ]
  },
  { name: 'package.json', type: 'file', path: '/package.json' },
  { name: 'README.md', type: 'file', path: '/README.md' },
  { name: 'tailwind.config.ts', type: 'file', path: '/tailwind.config.ts' },
  { name: 'vite.config.ts', type: 'file', path: '/vite.config.ts' },
]

function FileIcon({ type }: { type: 'file' | 'folder' }) {
  if (type === 'folder') {
    return (
      <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
        <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
      </svg>
    )
  }
  return (
    <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
    </svg>
  )
}

function FileTreeNode({ node, level = 0 }: { node: FileNode; level?: number }) {
  const [isExpanded, setIsExpanded] = useState(level === 0)

  const handleClick = () => {
    if (node.type === 'folder') {
      setIsExpanded(!isExpanded)
    } else {
      // Handle file selection/opening
      console.log('Opening file:', node.path)
    }
  }

  return (
    <div>
      <div
        className={`flex items-center gap-2 p-1 rounded cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 ${
          level > 0 ? 'ml-4' : ''
        }`}
        onClick={handleClick}
      >
        {node.type === 'folder' && (
          <svg className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        )}
        <FileIcon type={node.type} />
        <span className="text-sm">{node.name}</span>
      </div>
      
      {node.type === 'folder' && isExpanded && node.children && (
        <div>
          {node.children.map((child, index) => (
            <FileTreeNode key={`${child.path}-${index}`} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function FileExplorer() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[70vh]">
      {/* File Tree */}
      <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/60 overflow-auto">
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">Project Files</h3>
        <div className="space-y-1">
          {mockFileStructure.map((node, index) => (
            <FileTreeNode key={`${node.path}-${index}`} node={node} />
          ))}
        </div>
      </div>

      {/* File Content Preview */}
      <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/60">
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">File Preview</h3>
        {selectedFile ? (
          <div className="text-sm">
            <p className="text-gray-600 dark:text-gray-400 mb-2">Editing: {selectedFile}</p>
            <textarea 
              className="w-full h-64 p-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-mono text-xs"
              placeholder="File content will appear here..."
              defaultValue="// Click on a file in the tree to edit it
// This is a placeholder for file content
export default function Example() {
  return <div>Hello, World!</div>
}"
            />
          </div>
        ) : (
          <div className="text-gray-500 dark:text-gray-400 text-center py-8">
            <FileIcon type="file" />
            <p className="mt-2">Select a file to view its contents</p>
          </div>
        )}
      </div>
    </div>
  )
}