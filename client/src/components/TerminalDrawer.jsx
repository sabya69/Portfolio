import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from 'lucide-react';

export default function TerminalDrawer({ isOpen, onClose, profile, projects, skillCategories, experience, education }) {
  const [history, setHistory] = useState([
    { text: 'Sabyasachi Das Biswas Portfolio CLI v1.0.4', type: 'info' },
    { text: 'Type "help" to see available terminal commands.', type: 'info' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = inputVal.trim().toLowerCase();
      const newHistory = [...history, { text: `sabya@dev-box:~$ ${inputVal}`, type: 'input' }];

      if (cmd === 'help') {
        newHistory.push(
          { text: 'Available commands:', type: 'system' },
          { text: '  whoami      - Display professional summary', type: 'system' },
          { text: '  skills      - List full technical skill set', type: 'system' },
          { text: '  projects    - List projects & repositories', type: 'system' },
          { text: '  experience  - Show research & internship timeline', type: 'system' },
          { text: '  education   - Show B.Tech & academic records', type: 'system' },
          { text: '  contact     - Display contact details & links', type: 'system' },
          { text: '  clear       - Clear screen history', type: 'system' },
          { text: '  exit        - Close CLI terminal', type: 'system' }
        );
      } else if (cmd === 'whoami') {
        newHistory.push({
          text: `[Sabyasachi Das Biswas] ${profile?.summary || ''}`,
          type: 'output'
        });
      } else if (cmd === 'skills') {
        if (skillCategories) {
          skillCategories.forEach((cat) => {
            newHistory.push({
              text: `• ${cat.name.toUpperCase()}: ${cat.skills.join(', ')}`,
              type: 'output'
            });
          });
        }
      } else if (cmd === 'projects') {
        if (projects) {
          projects.forEach((p) => {
            newHistory.push({
              text: `► ${p.title} [${p.category}] - ${p.github}`,
              type: 'output'
            });
          });
        }
      } else if (cmd === 'exp' || cmd === 'experience') {
        if (experience) {
          experience.forEach((e) => {
            newHistory.push({
              text: `🏢 ${e.role} @ ${e.organization} (${e.period})`,
              type: 'output'
            });
          });
        }
      } else if (cmd === 'edu' || cmd === 'education') {
        if (education) {
          education.forEach((ed) => {
            newHistory.push({
              text: `🎓 ${ed.degree} | ${ed.institution} (${ed.grade})`,
              type: 'output'
            });
          });
        }
      } else if (cmd === 'contact') {
        newHistory.push(
          { text: `Email: ${profile?.email}`, type: 'output' },
          { text: `GitHub: ${profile?.github}`, type: 'output' },
          { text: `LinkedIn: ${profile?.linkedin}`, type: 'output' }
        );
      } else if (cmd === 'clear') {
        setHistory([]);
        setInputVal('');
        return;
      } else if (cmd === 'exit') {
        onClose();
        return;
      } else if (cmd !== '') {
        newHistory.push({
          text: `command not found: ${cmd}. Type "help" for available options.`,
          type: 'error'
        });
      }

      setHistory(newHistory);
      setInputVal('');
    }
  };

  return (
    <div className="modal-overlay">
      <div
        className="glass-panel"
        style={{
          width: '90%',
          maxWidth: '750px',
          height: 'min(500px, 82vh)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid var(--primary-glow)',
          boxShadow: '0 0 30px rgba(0, 243, 255, 0.2)'
        }}
      >
        {/* Terminal Title Bar */}
        <div style={{
          background: '#070b14',
          padding: '10px 16px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
            <TerminalIcon size={16} />
            <span>sabya@dev-box: ~/portfolio</span>
          </div>

          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Console Log Screen */}
        <div style={{
          flex: 1,
          background: '#04070e',
          padding: '16px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.88rem',
          overflowY: 'auto',
          lineHeight: '1.7'
        }}>
          {history.map((item, idx) => (
            <div
              key={idx}
              style={{
                color:
                  item.type === 'input'
                    ? 'var(--primary)'
                    : item.type === 'system'
                    ? 'var(--accent-green)'
                    : item.type === 'error'
                    ? 'var(--accent-rose)'
                    : item.type === 'info'
                    ? 'var(--accent-amber)'
                    : 'var(--text-main)',
                marginBottom: '4px'
              }}
            >
              {item.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Line */}
        <div style={{
          background: '#070b14',
          padding: '12px 16px',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: 'var(--font-mono)'
        }}>
          <span style={{ color: 'var(--accent-green)', fontWeight: '700' }}>sabya@dev-box:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleCommand}
            placeholder="type a command (e.g. help, skills, projects)..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#fff',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem'
            }}
          />
        </div>

      </div>
    </div>
  );
}
