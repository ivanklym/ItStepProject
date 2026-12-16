import React, { useState, useRef, useEffect } from 'react';
import Layout from '../components/Layout';
import './CounselorPage.css';

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'user',
    text: 'Я хочу вивчати Economics, маю GPA 3.8, SAT 1450 і потрібна financial aid. Які університети мені підійдуть?',
  },
  {
    id: 2,
    sender: 'ai',
    text: 'Для твого профілю найкраще: **Bayview University** (90%, Likely), **Lakeview** (91%, Target) і **Oakridge** (79%, Reach). У всіх сильна Economics і є aid.',
  },
  {
    id: 3,
    sender: 'user',
    text: 'Чому Lakeview має 91% match?',
  },
  {
    id: 4,
    sender: 'ai',
    text: 'Спеціальність збігається, GPA і SAT у середньому діапазоні, є aid, а твоє лідерство добре вписується в програму.',
  },
];

const QUICK_CHIPS = [
  'Що покращити у профілі?',
  'Які activities підходять?',
  'Що додати у список?',
];

// Допоміжна функція для рендерингу **жирного тексту** в повідомленнях AI
function renderFormattedText(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function CounselorPage({ onNavigate }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  // Автоскрол до останнього повідомлення
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (customText) => {
    const textToSend = (customText ?? inputValue).trim();
    if (!textToSend || isTyping) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputValue('');
    setIsTyping(true);

    // Імітація запиту до backend API (замініть на fetch('/api/counselor/chat', ...))
    setTimeout(() => {
      const aiReply = {
        id: Date.now() + 1,
        sender: 'ai',
        text: `Враховуючи твій **GPA 3.8** та **SAT 1450** для **Economics**, рекомендую додати **Swarthmore College** (85%, Target) — вони покривають 100% фінансової потреби.`,
      };
      setMessages((prev) => [...prev, aiReply]);
      setIsTyping(false);
    }, 900);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Layout
      activeNav="counselor"
      title="AI Counselor"
      subtitle="Питай про університети та свій профіль"
      onNavigate={onNavigate}
    >
      <div className="counselor-grid">
        <section className="chat-card" aria-label="AI Counselor Chat">
          <div className="messages-scroll-area">
            {messages.map((msg) => (
              <div key={msg.id} className={`msg-row ${msg.sender}`}>
                {msg.sender === 'ai' && (
                  <div className="ai-avatar-badge" aria-hidden="true">
                    ✦
                  </div>
                )}
                <div className={`msg-bubble ${msg.sender}`}>
                  {msg.sender === 'ai' ? renderFormattedText(msg.text) : msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="msg-row ai">
                <div className="ai-avatar-badge" aria-hidden="true">
                  ✦
                </div>
                <div className="msg-bubble ai">
                  <div className="typing-dots" aria-label="AI is typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="suggestion-chips">
            {QUICK_CHIPS.map((chip, index) => (
              <button
                key={chip}
                type="button"
                className={`suggestion-chip ${index === 0 ? 'highlighted' : ''}`}
                onClick={() => handleSendMessage(chip)}
                disabled={isTyping}
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="chat-input-box">
            <input
              type="text"
              placeholder="Напиши питання..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              type="button"
              className="send-msg-btn"
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>
        </section>

        <aside className="context-card">
          <h3>Контекст профілю</h3>
          <div className="context-list">
            <div className="context-item">
              <span>GPA</span>
              <strong>3.8</strong>
            </div>
            <div className="context-item">
              <span>SAT</span>
              <strong>1450</strong>
            </div>
            <div className="context-item">
              <span>Major</span>
              <strong>Economics</strong>
            </div>
            <div className="context-item">
              <span>Aid</span>
              <strong>Потрібна</strong>
            </div>
          </div>
        </aside>
      </div>
    </Layout>
  );
}