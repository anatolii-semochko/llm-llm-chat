const express = require('express');
const path = require('path');
const { OpenAI } = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3007;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'dist')));

let _localLLMClient = null;
function getLocalLLMClient() {
  if (!_localLLMClient) {
    _localLLMClient = new OpenAI({
      apiKey: process.env.LOCAL_LLM_API_KEY || 'local',
      baseURL: `http://${process.env.LOCAL_LLM_ADDRESS || '127.0.0.1'}:${process.env.LOCAL_LLM_PORT || '3007'}/v1`,
      timeout: parseInt(process.env.LOCAL_LLM_TIMEOUT_MS || '1800000'),
    });
  }
  return _localLLMClient;
}

async function callOpenAI(messages) {
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return client.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
    messages,
  });
}

async function callLocalLLM(messages) {
  return getLocalLLMClient().chat.completions.create({
    model: process.env.LOCAL_LLM_MODEL || 'qwen3:14b',
    messages,
  });
}

app.post('/api/chat', async (req, res) => {
  const { provider, messages } = req.body;

  if (!provider || !messages) {
    return res.status(400).json({ error: 'Missing provider or messages' });
  }

  const startTime = Date.now();

  try {
    let response;
    if (provider === 'openai') {
      response = await callOpenAI(messages);
    } else if (provider === 'local') {
      response = await callLocalLLM(messages);
    } else {
      return res.status(400).json({ error: `Unknown provider: ${provider}` });
    }

    res.json({
      content: response.choices[0].message.content,
      usage: response.usage,
      timeExecuting: (Date.now() - startTime) / 1000,
    });
  } catch (error) {
    console.error('LLM error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AI Chat server running on port ${PORT}`);
});
