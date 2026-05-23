"""
Fetch candlestick (OHLCV) data for a given ticker from Webull.

Usage:
    python get_candles.py <ticker> <count> <interval>

Intervals: m1, m5, m15, m30, h1, h2, h4, d1, w1
"""

import sys
import json
from webull import webull


def main():
    if len(sys.argv) < 4:
        print(json.dumps({"error": "Usage: get_candles.py <ticker> <count> <interval>"}))
        sys.exit(1)

    ticker = sys.argv[1]
    count = int(sys.argv[2])
    interval = sys.argv[3]

    wb = webull()
    bars = wb.get_bars(stock=ticker, interval=interval, count=count)

    if bars is None or bars.empty:
        print(json.dumps({"error": f"No data returned for {ticker}"}))
        sys.exit(1)

    result = bars.reset_index().rename(columns={"index": "timestamp"})
    print(result.to_json(orient="records", date_format="iso"))


if __name__ == "__main__":
    main()
