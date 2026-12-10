# StockWise AI — ANVESHAN 2026 Prototype

A responsive, interactive website prototype for the **Smart Inventory & Dead-Stock Predictor for Small Shops** idea.

## Start the website

**No installation required.** Unzip the project and double-click `index.html` in Chrome, Edge or Firefox. `styles.css`, `app.js`, and `favicon.svg` need to remain alongside `index.html`.

If you prefer a local server (recommended for further development):

```bash
cd stockwise-ai-prototype
python -m http.server 5500
```

Then open http://localhost:5500

A convenient **standalone HTML version** is also provided separately. It contains the CSS and JavaScript inline and can be opened with a single file.

## Features

- Overview: real-time metrics, sales chart (7 or 30 days), smart alerts, product snapshot
- Inventory: search/filter, add/edit products, reorder status, margins and expiry risk
- Sales: record sales, deduct stock, calculate revenue and estimated gross profit
- Purchases: record new deliveries and update stock and product costs
- Smart insights: expiry exposure, dead stock, reorder suggestions with calculation explanations
- Reports: revenue visualization, category investment, top sellers
- Settings: export inventory CSV / full backup JSON, reset sample data
- Browser localStorage saves changes on the same device/browser
- 12 sample grocery products and seeded demo transactions
- Responsive layout for phones and desktops

## What is not implemented

This is a **functional frontend prototype**, not a production MERN application. It is not connected to MongoDB, an Express API, authentication, supplier systems or a trained ML model. Predictions use transparent heuristics and moving-average demand estimates.

Do **not** claim this is a trained AI forecasting model during the ideathon. Describe the future roadmap: Express API + MongoDB + Python FastAPI model trained and evaluated using real retailer sales history, including uncertainty and stock wastage metrics.

## Prediction logic

- Weighted daily demand = `0.65 × sold7 / 7 + 0.35 × sold30 / 30`
- Reorder point = `ceil(daily demand × lead time + safety stock)`
- Suggested order quantity = `max(0, ceil(daily demand × (lead time + 7) + safety stock − current stock))`
- Expiry risk units = `max(0, stock − floor(daily demand × days until expiry))`, for products with expiry within 45 days
- Potential expiry cost exposure = `risk units × purchase cost`
- Dead stock = stock > 0 and 30-day recorded sales <= 2

Sales recorded inside the last 7 or 30 days increase the corresponding demand counters. For demo simplicity, those counters do not automatically roll off older sales as calendar time passes. Adding a fresh sale reduces stock; adding a purchase increases stock.

Demo data is illustrative, including seeded historical transactions and rolling-demand counters. This is not intended to be an auditable business ledger.

## Ideathon demo flow (2–3 minutes)

1. Open Overview; point out inventory value, risk, low-stock alerts, and live sales graph.
2. Go to AI Insights; explain the **expiry exposure** calculation on Sunfeast Marie Light.
3. Open Inventory and filter by Low Stock / Expiry Risk / Dead Stock.
4. Record a sale of Maggi Noodles; show that sales and stock reflect the change.
5. Explain the planned backend and forecasting ML model for later rounds.

## Technology

Vanilla HTML/CSS/JavaScript (zero JS dependencies) to make the prototype quick to run and easy to demonstrate offline. Font loads from Google Fonts where available, with system font fallback when offline.

## Team & branding

Replace the demo name `Sharma Kirana Store` in `app.js` (seed function) and adjust branding in `index.html`/`styles.css` as needed. 