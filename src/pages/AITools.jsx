import React, { useState, useRef, useEffect } from 'react';
import {generateAIResponse } from '../services/aiService';
import { useStudy } from '../context/StudyContext';
import { FiSend, FiZap, FiBookOpen, FiHelpCircle, FiLayers } from 'react-icons/fi';
import { motion } from 'framer-motion';

const QUICK_PROMPTS = [
  { icon: <FiBookOpen />, label: 'Summarize',  prompt: 'Generate a summary for Binary Search Trees' },
  { icon: <FiHelpCircle />, label: 'Quiz Me',  prompt: 'Give me 5 practice questions on Graph Algorithms' },
  { icon: <FiLayers />, label: 'Flashcards',   prompt: 'Create flashcards for Dynamic Programming' },
];

function FlashcardView({ json }) {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  let cards = [];
  try { cards = JSON.parse(json); } catch { return null; }

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '0.78rem', color: 'var(--muted)' }}>
        Card {current + 1} of {cards.length} · Click card to flip
      </div>
      <div className={`flashcard${flipped ? ' flipped' : ''}`} onClick={() => setFlipped(p => !p)}>
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Question</div>
              {cards[current]?.q}
            </div>
          </div>
          <div className="flashcard-back">
            <div>
              <div style={{ fontSize: '0.7rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Answer</div>
              {cards[current]?.a}
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '0.75rem' }}>
        <button className="btn btn-ghost btn-sm" disabled={current === 0} onClick={() => { setCurrent(p => p - 1); setFlipped(false); }}>← Prev</button>
        <button className="btn btn-ghost btn-sm" disabled={current === cards.length - 1} onClick={() => { setCurrent(p => p + 1); setFlipped(false); }}>Next →</button>
      </div>
    </div>
  );
}

function AiBubble({ msg }) {
  const isFlashcard = msg.role === 'assistant' && msg.content.includes('FLASHCARDS_JSON');

  if (isFlashcard) {
    const json = msg.content.split('FLASHCARDS_JSON\n')[1];
    return (
      <div className="ai-message assistant">
        <div className="ai-avatar" style={{ background: 'rgba(108,99,255,0.2)', color: 'var(--accent)' }}>🤖</div>
        <div style={{ flex: 1 }}><FlashcardView json={json} /></div>
      </div>
    );
  }

  return (
    <div className={`ai-message ${msg.role}`}>
      {msg.role === 'assistant' && (
        <div className="ai-avatar" style={{ background: 'rgba(108,99,255,0.2)', color: 'var(--accent)' }}>🤖</div>
      )}
      <div className="ai-bubble">{msg.content}</div>
      {msg.role === 'user' && (
        <div className="ai-avatar" style={{ background: 'rgba(72,255,160,0.15)', color: 'var(--accent2)' }}>👤</div>
      )}
    </div>
  );
}

export default function AITools() {
  const { subjects, topics } = useStudy();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '👋 Hi! I\'m your AI Study Assistant.\n\nI can help you with:\n• Summaries — "Generate a summary for Binary Trees"\n• Practice Questions — "Give me quiz questions on Sorting"\n• Flashcards — "Create flashcards for Graph Algorithms"\n\nTry a quick prompt below or type your own!' }
  ]);
  const [input, setInput]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [apiKey, setApiKey]     = useState('');
  const [showKey, setShowKey]   = useState(false);
  const bottomRef               = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const send = async (prompt) => {
    const text = (prompt || input).trim();
    if (!text) return;
    setMessages(p => [...p, { role: 'user', content: text }]);
    setInput('');
    setLoading(true);
    const res = await generateAIResponse(text, apiKey);
    setMessages(p => [...p, { role: 'assistant', content: res }]);
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">AI Study Assistant</h1>
        <p className="page-sub">Generate summaries, quizzes, and flashcards instantly.</p>
      </div>

      <div className="page-body">
        <div className="grid-2" style={{ alignItems: 'start', gap: '1.5rem' }}>
          {/* Chat */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: 520 }}>
            <div className="ai-chat-wrap" style={{ flex: 1 }}>
              {messages.map((m, i) => <AiBubble key={i} msg={m} />)}
              {loading && (
                <div className="ai-message assistant">
                  <div className="ai-avatar" style={{ background: 'rgba(108,99,255,0.2)', color: 'var(--accent)' }}>🤖</div>
                  <div className="ai-bubble" style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                    {[0,1,2].map(i => (
                      <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: `pulse 1s ${i * 0.2}s infinite` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="ai-input-row">
              <textarea
                className="ai-textarea"
                placeholder="Ask anything about your study topics…"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                rows={2}
              />
              <button className="btn btn-primary btn-icon" style={{ padding: '0.75rem' }} onClick={() => send()} disabled={!input.trim() || loading}>
                <FiSend size={16} />
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Quick Prompts */}
            <div className="card">
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.75rem' }}>⚡ Quick Prompts</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {QUICK_PROMPTS.map(q => (
                  <button key={q.label} className="btn btn-ghost" style={{ justifyContent: 'flex-start', gap: '0.6rem' }}
                    onClick={() => send(q.prompt)}>
                    {q.icon} {q.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic-based prompts */}
            {topics.length > 0 && (
              <div className="card">
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.75rem' }}>📚 Your Topics</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: 200, overflowY: 'auto' }}>
                  {topics.slice(0, 8).map(t => (
                    <button key={t.id} className="btn btn-ghost btn-sm" style={{ justifyContent: 'flex-start' }}
                      onClick={() => send(`Generate a summary for ${t.name}`)}>
                      📖 {t.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* API Key */}
            <div className="card">
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>🔑 API Key (Optional)</div>
              <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>
                Add your Anthropic API key for real AI responses. Without it, demo responses are used.
              </p>
              <input
                className="form-control"
                type={showKey ? 'text' : 'password'}
                placeholder="sk-ant-…"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
              />
              <button className="btn btn-ghost btn-sm" style={{ marginTop: '0.5rem' }} onClick={() => setShowKey(p => !p)}>
                {showKey ? 'Hide' : 'Show'} key
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}