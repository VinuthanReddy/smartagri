import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import './AiChatbot.css';

const API = 'http://localhost:8081/api/ai/chat';

const AiChatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "👋 Namaste! I'm AgriBot, your AI farming assistant. Ask me anything about crops, soil, pests, weather, or market prices!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const buildHistory = () =>
    messages.slice(1).map(m => `${m.role === 'user' ? 'Farmer' : 'AgriBot'}: ${m.text}`).join('\n');

  const send = async () => {
    const msg = input.trim();
    if (!msg || loading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setLoading(true);
    try {
      const res = await axios.post(API, { message: msg, history: buildHistory() });
      setMessages(prev => [...prev, { role: 'bot', text: res.data.response }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: '⚠️ AI service unavailable. Please check your API key configuration.' }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const quickQuestions = [
    'Best crop for black soil in Kharif?',
    'How to control aphids in cotton?',
    'What is PM-KISAN scheme?',
    'When to irrigate wheat crop?',
  ];

  return (
    <>
      {/* Floating Button */}
      <button className="chatbot-fab" onClick={() => setOpen(!open)} title="Ask AgriBot">
        {open ? '✕' : '🤖'}
        {!open && <span className="fab-label">AgriBot</span>}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="bot-avatar">🌾</div>
            <div>
              <div className="bot-name">AgriBot</div>
              <div className="bot-status">● AI Online</div>
            </div>
            <button className="close-btn" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>
                {m.role === 'bot' && <span className="msg-avatar">🤖</span>}
                <div className="msg-bubble">{m.text}</div>
                {m.role === 'user' && <span className="msg-avatar user">👨‍🌾</span>}
              </div>
            ))}
            {loading && (
              <div className="chat-msg bot">
                <span className="msg-avatar">🤖</span>
                <div className="msg-bubble typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {messages.length === 1 && (
            <div className="quick-questions">
              <p>Quick questions:</p>
              {quickQuestions.map((q, i) => (
                <button key={i} onClick={() => { setInput(q); }}>
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="chatbot-input">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask about crops, soil, pests..."
              rows={2}
            />
            <button onClick={send} disabled={!input.trim() || loading} className="send-btn">
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AiChatbot;
