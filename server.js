const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.MIMO_API_KEY || 'your-api-key-here',
  baseURL: process.env.MIMO_BASE_URL || 'https://api.xiaomimimo.com/v1',
});

const MODEL = process.env.MIMO_MODEL || 'MiMo-V2.5-Pro';

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, stream } = req.body;
    
    if (stream) {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      
      const completion = await client.chat.completions.create({
        model: MODEL,
        messages,
        stream: true,
      });
      
      for await (const chunk of completion) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }
      res.write('data: [DONE]\n\n');
      res.end();
    } else {
      const completion = await client.chat.completions.create({
        model: MODEL,
        messages,
      });
      res.json({ content: completion.choices[0].message.content });
    }
  } catch (error) {
    console.error('Chat error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Content generation endpoint
app.post('/api/generate', async (req, res) => {
  try {
    const { type, prompt, language = 'en' } = req.body;
    
    const systemPrompts = {
      article: `You are a professional content writer. Write a well-structured article based on the user's topic. Use markdown formatting. Language: ${language}`,
      social: `You are a social media expert. Create engaging social media posts (Twitter/X, LinkedIn, Instagram caption) based on the user's topic. Language: ${language}`,
      email: `You are a professional email writer. Write a clear, professional email based on the user's request. Language: ${language}`,
      summary: `You are an expert summarizer. Provide a concise, clear summary of the given text. Keep key points. Language: ${language}`,
      translate: `You are a professional translator. Translate the given text accurately while maintaining tone and context. Target language: ${language}`,
      code: `You are an expert programmer. Generate clean, well-commented code based on the user's request. Include explanations.`,
    };

    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompts[type] || systemPrompts.article },
        { role: 'user', content: prompt },
      ],
    });

    res.json({ 
      content: completion.choices[0].message.content,
      type,
      model: MODEL,
    });
  } catch (error) {
    console.error('Generate error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', model: MODEL, timestamp: new Date().toISOString() });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('client/dist'));
  app.get('*', (req, res) => {
    res.sendFile(require('path').resolve(__dirname, 'client', 'dist', 'index.html'));
  });
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`MiMo Content Studio running on port ${PORT}`));