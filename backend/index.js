require('dotenv').config();
console.log("Current working directory:", process.cwd());
console.log("Gemini API Key loaded:", process.env.GEMINI_API_KEY);
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const { Configuration, OpenAIApi } = require('openai');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend server is running.' });
});

const { GoogleGenerativeAI } = require("@google/generative-ai");

// ... existing code ...

const geminiApiKey = process.env.GEMINI_API_KEY;
const genAI = geminiApiKey ? new GoogleGenerativeAI(geminiApiKey) : null;

app.post('/api/chat', async (req, res) => {
  const { message, language } = req.body;
  if (!genAI) {
    return res.status(500).json({ reply: 'Gemini API key not set in backend.' });
  }
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `You are a multilingual healthcare assistant. Reply in this language: ${language}. User: ${message}`;
    const result = await model.generateContent(prompt);
    const reply = result?.response?.text() || "Sorry, I couldn't generate a response.";
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ reply: 'Gemini error: ' + (err.message || err.toString()) });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
