import React, { useState } from 'react';
import EnhancedTerminal from './components/EnhancedTerminal';

export default function App() {
  console.log('App component rendering...');
  const [terminalVisible, setTerminalVisible] = useState(false);

  return (
    <div style={{ 
      padding: '20px', 
      color: 'white', 
      backgroundColor: '#1e1e1e',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <h1>🎉 TEST01 IDE - Working!</h1>
      <p>✅ Electron + Vite + React is running successfully!</p>
      <p>✅ node-pty is installed and ready!</p>
      <button 
        onClick={() => setTerminalVisible(!terminalVisible)}
        style={{
          padding: '10px 20px',
          marginTop: '20px',
          backgroundColor: '#007acc',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          width: 'fit-content'
        }}
      >
        {terminalVisible ? 'Hide Terminal' : 'Show Native Terminal'}
      </button>
      
      {terminalVisible && (
        <div style={{ marginTop: '20px', flex: 1 }}>
          <EnhancedTerminal onClose={() => setTerminalVisible(false)} />
        </div>
      )}
    </div>
  );
} 