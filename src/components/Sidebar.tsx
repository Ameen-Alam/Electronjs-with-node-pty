import React, { useState } from 'react';
import './Sidebar.css';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onFileSelect: (filePath: string) => void;
}

interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'folder';
  children?: FileNode[];
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, onFileSelect }) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [files, setFiles] = useState<FileNode[]>([
    {
      name: 'src',
      path: 'src',
      type: 'folder',
      children: [
        { name: 'App.tsx', path: 'src/App.tsx', type: 'file' },
        { name: 'main.tsx', path: 'src/main.tsx', type: 'file' },
        {
          name: 'components',
          path: 'src/components',
          type: 'folder',
          children: [
            { name: 'Sidebar.tsx', path: 'src/components/Sidebar.tsx', type: 'file' },
            { name: 'EditorArea.tsx', path: 'src/components/EditorArea.tsx', type: 'file' },
            { name: 'Terminal.tsx', path: 'src/components/Terminal.tsx', type: 'file' }
          ]
        }
      ]
    },
    { name: 'package.json', path: 'package.json', type: 'file' },
    { name: 'tsconfig.json', path: 'tsconfig.json', type: 'file' },
    { name: 'vite.config.ts', path: 'vite.config.ts', type: 'file' }
  ]);

  const toggleFolder = (folderPath: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderPath)) {
      newExpanded.delete(folderPath);
    } else {
      newExpanded.add(folderPath);
    }
    setExpandedFolders(newExpanded);
  };

  const renderFileTree = (nodes: FileNode[], level = 0): React.ReactNode => {
    return nodes.map((node) => (
      <div key={node.path} style={{ paddingLeft: level * 16 }}>
        <div 
          className={`file-item ${node.type}`}
          onClick={() => {
            if (node.type === 'folder') {
              toggleFolder(node.path);
            } else {
              onFileSelect(node.path);
            }
          }}
        >
          <span className="icon">
            {node.type === 'folder' ? 
              (expandedFolders.has(node.path) ? '📁' : '📂') : 
              '📄'
            }
          </span>
          <span className="name">{node.name}</span>
        </div>
        {node.type === 'folder' && 
         expandedFolders.has(node.path) && 
         node.children && 
         renderFileTree(node.children, level + 1)
        }
      </div>
    ));
  };

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <button className="toggle-btn" onClick={onToggle}>
          {collapsed ? '→' : '←'}
        </button>
        <span className="title">Explorer</span>
      </div>
      <div className="sidebar-content">
        {renderFileTree(files)}
      </div>
    </div>
  );
};

export default Sidebar; 