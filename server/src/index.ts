import express from 'express';
import { runPythonScript } from './python.js';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// GET /api/candles?ticker=AAPL&count=50&interval=m5
app.get('/api/candles', async (req, res) => {
  const { ticker, count = '50', interval = 'm5' } = req.query;

  if (!ticker || typeof ticker !== 'string') {
    res.status(400).json({ error: 'ticker query param is required' });
    return;
  }

  try {
    const data = await runPythonScript('get_candles.py', [ticker, String(count), String(interval)]);
    res.json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    res.status(500).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
