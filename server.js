import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get('/', (req, res) => {
  res.send('CivicGuide Backend Running!');
});

app.post('/api/chat', async (req, res) => {
  try {
    const { question } = req.body;

    if (!question?.trim()) {
      return res.status(400).json({ answer: 'Enter a question.' });
    }

    const response = await client.responses.create({
      model: 'gpt-4.1-mini',
      instructions: 'You are CivicGuide, a neutral Indian election information assistant. Explain voting and election procedures simply. Never support political parties or candidates. Direct users to eci.gov.in for official information.',
      input: question
    });

    res.json({ answer: response.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ answer: 'AI connection failed. Please check server settings.' });
  }
});

app.listen(5000, () => {
  console.log('CivicGuide Backend Running on port 5000');
});