# CandleCatcher

A React + TypeScript frontend, Node.js + TypeScript backend, and Python scripts for Webull market data.

## Requirements

- Node.js v22+
- Python 3.13+

## Project Structure

```
CandleCatcher/
├── client/           # React + TypeScript (Vite)
├── server/           # Node.js + TypeScript (Express)
│   └── src/
│       ├── index.ts  # Routes (calls Python scripts via subprocess)
│       └── python.ts # Python script runner utility
└── python/
    ├── requirements.txt
    └── scripts/
        └── get_candles.py  # Fetch OHLCV candlestick data from Webull
```

## Getting Started

**1. Install Node dependencies:**

```bash
npm install
```

**2. Set up Python environment:**

```bash
cd python
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

**3. Run both client and server:**

```bash
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:3001

## API

| Endpoint | Params | Description |
|----------|--------|-------------|
| `GET /api/health` | — | Health check |
| `GET /api/candles` | `ticker`, `count`, `interval` | Fetch candlestick data via Webull |

**Candle intervals:** `m1`, `m5`, `m15`, `m30`, `h1`, `h2`, `h4`, `d1`, `w1`

**Example:**
```
GET /api/candles?ticker=AAPL&count=50&interval=m5
```
