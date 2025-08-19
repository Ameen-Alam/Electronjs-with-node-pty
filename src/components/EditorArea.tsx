import React, { useState, useEffect } from 'react';
import './EditorArea.css';

interface EditorAreaProps {
  activeFile: string | null;
  onFileChange: (filePath: string) => void;
}

interface Tab {
  path: string;
  name: string;
  content: string;
  modified: boolean;
}

const EditorArea: React.FC<EditorAreaProps> = ({ activeFile, onFileChange }) => {
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [activeTab, setActiveTab] = useState<string | null>(null);

  useEffect(() => {
    if (activeFile && !tabs.find(tab => tab.path === activeFile)) {
      // Simulate file content - in a real app, you'd read from the filesystem
      const fileName = activeFile.split('/').pop() || activeFile;
      const newTab: Tab = {
        path: activeFile,
        name: fileName,
        content: `// ${fileName}\n// This is a placeholder content for ${activeFile}\n\nimport React from 'react';\n\nexport default function ${fileName.replace('.tsx', '').replace('.ts', '')}() {\n  return (\n    <div>\n      <h1>${fileName}</h1>\n      <p>Edit this file to see changes!</p>\n    </div>\n  );\n}`,
        modified: false
      };
      setTabs(prev => [...prev, newTab]);
      setActiveTab(activeFile);
    } else if (activeFile) {
      setActiveTab(activeFile);
    }
  }, [activeFile, tabs]);

  const closeTab = (tabPath: string) => {
    setTabs(prev => prev.filter(tab => tab.path !== tabPath));
    if (activeTab === tabPath) {
      const remainingTabs = tabs.filter(tab => tab.path !== tabPath);
      setActiveTab(remainingTabs.length > 0 ? remainingTabs[0].path : null);
    }
  };

  const updateTabContent = (tabPath: string, content: string) => {
    setTabs(prev => prev.map(tab => 
      tab.path === tabPath 
        ? { ...tab, content, modified: true }
        : tab
    ));
  };

  const currentTab = tabs.find(tab => tab.path === activeTab);

  return (
    <div className="editor-area">
      <div className="tabs">
        {tabs.map(tab => (
          <div 
            key={tab.path} 
            className={`tab ${activeTab === tab.path ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.path)}
          >
            <span className="tab-name">{tab.name}</span>
            {tab.modified && <span className="modified-indicator">•</span>}
            <button 
              className="close-tab"
              onClick={(e) => {
                e.stopPropagation();
                closeTab(tab.path);
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <div className="editor-content">
        {currentTab ? (
          <textarea
            value={currentTab.content}
            onChange={(e) => updateTabContent(currentTab.path, e.target.value)}
            placeholder="Start typing..."
            className="code-editor"
          />
        ) : (
          <div className="welcome-screen">
            <h2>Welcome to Your IDE</h2>
            <p>Select a file from the sidebar to start editing</p>
            <div className="features">
              <div className="feature">
                <h3>📁 File Explorer</h3>
                <p>Browse and manage your project files</p>
              </div>
              <div className="feature">
                <h3>💻 Terminal</h3>
                <p>Run commands and manage your project</p>
              </div>
              <div className="feature">
                <h3>🤖 AI Assistant</h3>
                <p>Coming soon - AI-powered code assistance</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditorArea; 