import React, { useState, useRef, useEffect } from 'react';

const SUGGESTIONS = [
  'Tell me about your projects',
  'What are your skills?',
  'Azure certifications?',
  'How to contact you?',
];

// System prompt describing Shanmuk for the AI assistant
const SYSTEM_PROMPT = `You are an AI portfolio assistant for Shanmukeswara Reddy Medapati (Shanmuk), an AI & Machine Learning Engineer. 
Answer questions about Shanmuk warmly and professionally. Here's his profile:

NAME: Shanmukeswara Reddy Medapati (goes by Shanmuk)
ROLE: AI & ML Engineer
EDUCATION: M.Tech CSE at Amrita Vishwa Vidyapeetham (2025–present), B.Tech CSE at Jain University (GPA 9.153/10, 2020–2024)
WORK: Full Stack Intern at Technofly Solutions, Bengaluru (Feb–Aug 2024) — built Django audio/video chat app with REST APIs

PROJECTS:
1. AI Telemedicine Framework (Jan–Apr 2026): Random Forest disease prediction, Flask REST API, rural healthcare, Joblib deployment
2. Music Recommendation by Mood (2023–2024): ML-based mood-to-music mapping, PUBLISHED in Edward Elgar Publishing 2025
3. IoT Smart Street Lighting (2022–2023): IoT-based intelligent street lighting for smart cities

SKILLS: Python, TensorFlow, Keras, scikit-learn, OpenCV, Django, Flask, REST APIs, Pandas, NumPy, Matplotlib, MySQL, PostgreSQL, Power BI, R, C++, HTML/CSS

CERTIFICATIONS: 
- Microsoft Certified: Azure AI Engineer Associate (Mar 2024)
- Microsoft Certified: Azure AI Fundamentals (Jan 2024)  
- Machine Learning with Python — freeCodeCamp (Apr 2023)

ACHIEVEMENTS: Microsoft AI Odyssey Challenge (Jan 2024), GDSC Member at Jain University, CodeWars (Nov 2022), IEEE Contest (2021)
CONTACT: medapatishanmuk@gmail.com | +91 85658 37777
GITHUB: github.com/Shanmuk777
LINKEDIN: linkedin.com/in/shanmukmedapati

Keep answers concise, friendly, and focused on Shanmuk's actual experience. If asked something unrelated to Shanmuk's portfolio, politely redirect.`;

/**
 * AI-powered chatbot assistant using Anthropic API
 * Answers visitor questions about Shanmuk's portfolio
 */
export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Shanmuk's AI assistant 👋 Ask me anything about his projects, skills, or experience!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput('');

    const newMessages = [...messages, { role: 'user', text: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      // Build conversation history for the API (skip the initial bot greeting)
      const conversationMessages = newMessages
        .slice(1)
        .map(m => ({
          role: m.role === 'bot' ? 'assistant' : 'user',
          content: m.text,
        }));

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: conversationMessages,
        }),
      });

      const data = await response.json();
      const replyText = data.content?.map(b => b.text || '').join('') || "I couldn't fetch a response. Please try again!";

      setMessages(prev => [...prev, { role: 'bot', text: replyText }]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { role: 'bot', text: "Oops, something went wrong. Please try again or reach out directly via email!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat panel */}
      <div className={`chatbot-panel ${open ? 'open' : 'closed'}`}>
        <div className="chatbot-header">
          <div className="chatbot-avatar">🤖</div>
          <div>
            <div className="chatbot-name">Portfolio AI</div>
            <div className="chatbot-status">Online</div>
          </div>
        </div>

        {/* Suggestion chips (show when just greeting) */}
        {messages.length === 1 && (
          <div className="chatbot-suggestions">
            {SUGGESTIONS.map(s => (
              <button key={s} className="chatbot-suggestion" onClick={() => sendMessage(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="chatbot-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-msg ${msg.role}`}>
              {msg.text}
            </div>
          ))}
          {loading && (
            <div className="chat-typing">
              <span /><span /><span />
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="chatbot-input-row">
          <input
            ref={inputRef}
            className="chatbot-input"
            placeholder="Ask about Shanmuk..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
          />
          <button
            className="chatbot-send"
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
          >
            ↑
          </button>
        </div>
      </div>

      {/* Toggle button */}
      <button
        className="chatbot-toggle"
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle AI chat assistant"
      >
        {open ? '✕' : '💬'}
      </button>
    </>
  );
}
