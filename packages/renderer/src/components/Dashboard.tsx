import { useState, useEffect } from 'react';
import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { getMcpStatus } from '@app/preload';

const initialNodes = [
  { id: '1', position: { x: 0, y: 0 }, data: { label: 'Project Alpha' } },
  { id: '2', position: { x: 0, y: 100 }, data: { label: 'Task 1: Setup' } },
];
const initialEdges = [{ id: 'e1-2', source: '1', target: '2' }];

export const Dashboard = () => {
  const [mcpStatus, setMcpStatus] = useState<boolean>(false);
  const [messages, setMessages] = useState<{ role: string, content: string }[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const checkStatus = async () => {
      const status = await getMcpStatus();
      setMcpStatus(status);
    };
    checkStatus();
    const interval = setInterval(checkStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = () => {
    if (!input) return;
    setMessages([...messages, { role: 'user', content: input }]);
    // Here we would call the LLM/MCP
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm processing that. I've logged it in the orchestrator." }]);
    }, 1000);
    setInput('');
  };

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', background: '#1a1a1a', color: 'white', overflow: 'hidden' }}>
      {/* Sidebar / Chat */}
      <div style={{ width: '350px', borderRight: '1px solid #333', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #333' }}>
          <h2>PM Bot</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: mcpStatus ? '#10b981' : '#ef4444' }} />
            <span style={{ fontSize: '12px', color: '#999' }}>MCP Orchestrator: {mcpStatus ? 'Online' : 'Offline'}</span>
          </div>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {messages.map((m, i) => (
            <div key={i} style={{ marginBottom: '15px', textAlign: m.role === 'user' ? 'right' : 'left' }}>
              <div style={{ 
                display: 'inline-block', 
                padding: '10px', 
                borderRadius: '10px', 
                background: m.role === 'user' ? '#4f46e5' : '#333',
                maxWidth: '80%'
              }}>
                {m.content}
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '20px', borderTop: '1px solid #333' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask the PM Bot..."
              style={{ flex: 1, padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#222', color: 'white' }}
            />
            <button onClick={handleSend} style={{ padding: '10px 15px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Send
            </button>
          </div>
        </div>
      </div>

      {/* Main Flow Area */}
      <div style={{ flex: 1, position: 'relative' }}>
        <ReactFlow
          nodes={initialNodes}
          edges={initialEdges}
          fitView
        >
          <Background color="#333" />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
};
