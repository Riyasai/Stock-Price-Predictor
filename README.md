# StockVision AI 📈

A stock price predictor that uses **Linear Regression** on historical market data to forecast 30-day price trends. Built with Python, Flask, and Scikit-learn.

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=flat&logo=flask)
![scikit-learn](https://img.shields.io/badge/Scikit--learn-1.3-F7931E?style=flat&logo=scikit-learn&logoColor=white)

## ✨ Features

| Feature | Details |
|---|---|
| **Live Data** | Fetches real-time stock prices via Yahoo Finance (with offline fallback) |
| **ML Prediction** | 30-day price forecast using Polynomial Regression (degree 2) |
| **Moving Averages** | 50-day and 200-day moving average overlays |
| **Interactive Charts** | Hover, zoom and pan with Plotly.js |
| **Premium UI** | Dark-mode frosted-glass design |
| **Universal Search** | Supports any ticker — stocks, ETFs, crypto (e.g. BTC-USD) |
| **Offline Mode** | Works without internet using built-in sample data |

## 🛠️ Tech Stack

- **Backend** — Python 3.10+, Flask
- **Machine Learning** — Scikit-learn (LinearRegression + PolynomialFeatures), NumPy, Pandas
- **Data Source** — yfinance (Yahoo Finance API) with sample data fallback
- **Frontend** — HTML5, CSS3 (Glassmorphism), Vanilla JavaScript
- **Charts** — Plotly.js

## 📦 Quick Start

```bash
# 1. Clone
git clone https://github.com/yourusername/stockvision-ai.git
cd stockvision-ai

# 2. Virtual environment (recommended)
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS / Linux

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run
python app.py
```

Open **http://127.0.0.1:5000** in your browser.

## 🧠 How It Works

1. **Data Collection** — Tries to fetch 2 years of historical data via `yfinance`. Falls back to realistic sample data if the API is unavailable.
2. **Feature Engineering** — Converts dates to sequential integers; computes 50 & 200-day moving averages.
3. **Model Training** — Fits a Polynomial Regression (degree 2) on the full history.
4. **Forecasting** — Projects the learned curve 30 days into the future.
5. **Visualization** — Renders everything in an interactive Plotly.js chart.

## 📂 Project Structure

```
stockvision-ai/
├── app.py                  # Flask server + ML logic
├── requirements.txt        # Python dependencies
├── .gitignore
├── README.md
├── templates/
│   └── index.html          # Main UI
└── static/
    ├── css/
    │   └── style.css       # Glassmorphism design
    └── js/
        └── script.js       # Chart rendering & API calls
```

## ⚠️ Disclaimer

Stock markets are highly unpredictable. Polynomial regression captures historical trends but does not account for news, earnings, or macroeconomic events. **This is not financial advice.**

---

Built with ❤️ using Python & Machine Learning.
