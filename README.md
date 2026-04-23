# Shanmuk Portfolio — AI & ML Engineer

A futuristic, interactive portfolio website for Shanmukeswara Reddy Medapati, built with React.

## ✨ Features

- 🧠 Neural network animated background
- ⌨️ Typing effect hero section
- 🤖 AI chatbot assistant (powered by Anthropic Claude API)
- 📊 Animated skill progress bars
- 🃏 Interactive project cards with hover effects
- 📅 Experience & education timeline
- 🌙 Dark / Light mode toggle
- 📱 Fully responsive (mobile + desktop)
- 🖱️ Custom animated cursor
- ⚡ Loading screen

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The site runs at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output goes to the `build/` folder.

---

## ☁️ Deployment

### Vercel (Recommended)

1. Push this project to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → Import project
3. Select the repo → Framework: **Create React App**
4. Click Deploy ✅

### Netlify

1. Run `npm run build`
2. Drag the `build/` folder to [netlify.com/drop](https://netlify.com/drop)
   — or connect your GitHub repo for auto-deploys

---

## 🤖 AI Chatbot Setup

The chatbot uses the Anthropic Claude API. It works out-of-the-box in the Claude.ai artifact environment.

For standalone deployment, you'll need to proxy API calls through a backend (to keep your API key secure):

```js
// Example: Replace the fetch URL in ChatBot.js
const response = await fetch('/api/chat', { // your backend endpoint
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages: conversationMessages }),
});
```

A simple Express.js backend example:

```js
// server.js
const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const app = express();
app.use(express.json());

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;
  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1000,
    system: '...your system prompt...',
    messages,
  });
  res.json(response);
});

app.listen(3001);
```

---

## 📁 Project Structure

```
src/
├── App.js                  # Root app, dark/light mode state
├── index.js                # Entry point
├── styles/
│   └── global.css          # All styles + design tokens
├── hooks/
│   └── useReveal.js        # Scroll-triggered animation hook
└── components/
    ├── LoadingScreen.js    # Animated loading splash
    ├── Cursor.js           # Custom dual-layer cursor
    ├── NeuralBackground.js # Canvas neural network animation
    ├── Navbar.js           # Sticky nav with mobile menu
    ├── Hero.js             # Hero with typing effect + orb
    ├── About.js            # About with code block
    ├── Skills.js           # Animated skill bars
    ├── Projects.js         # Project cards
    ├── Experience.js       # Timeline for work + education
    ├── Certifications.js   # Certs + publication highlight
    ├── Contact.js          # Form + social links + footer
    └── ChatBot.js          # AI-powered chatbot
```

## 🎨 Customization

All design tokens are in `src/styles/global.css` under `:root`:

```css
--accent-cyan: #00c8ff;    /* Primary accent */
--accent-teal: #00ffcc;    /* Secondary accent */
--accent-violet: #7c3aed;  /* Tech badges */
--accent-orange: #ff6b35;  /* GPA badges, highlights */
```

## 📬 Contact Form

Currently shows a success state on submit. To wire up real email sending:

- [Formspree](https://formspree.io) — add `action="https://formspree.io/f/YOUR_ID"` to the form
- [EmailJS](https://emailjs.com) — client-side email without a backend
- Custom backend with Nodemailer

---

Built with ❤️ using React · Futuristic AI aesthetic
