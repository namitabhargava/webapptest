# Options Copilot Architecture

## User flows
1. Disclaimer -> accept risks -> onboarding profile
2. Dashboard -> daily trade ideas -> trade detail -> explain mode
3. Trade detail -> checklist -> risk acknowledgment -> paper execute
4. Portfolio -> monitor P/L and DTE -> alerts -> suggested action

## Database schema (SQLite/Postgres)
- users(id, email, created_at)
- risk_profiles(user_id, capital, risk_level, goal, max_loss_amount, advanced_mode)
- watchlist(user_id, ticker)
- trade_ideas(id, ticker, strategy, entry_range, expiration_date, strike, max_profit, max_loss, breakeven, confidence, risk_rating, rationale, risks)
- guardrail_events(id, user_id, trade_idea_id, event_type, severity, message, created_at)
- alerts(id, user_id, type, ticker, threshold, channel, active)
- positions(id, user_id, ticker, strategy, entry_price, contracts, opened_at, expiration, stop_loss, take_profit, status)
- position_updates(id, position_id, pnl, dte, suggestion, updated_at)
- disclaimers(id, user_id, accepted_at, version)

## API endpoints
- POST /onboarding/profile
- GET /trade-ideas
- GET /trade-ideas/{id}
- POST /trade-ideas/{id}/explain
- POST /guardrails/check
- POST /alerts
- GET /alerts
- GET /portfolio
- POST /portfolio/positions
- GET /dashboard
- GET /health

## Guardrails rules
- Position size > configured % capital => warning
- DTE below 7 => warning
- Bid/ask spread too wide => warning
- OI/volume below threshold => warning
- Earnings within configurable window => warning
- IV rank high => warning
- Max loss above user cap => block

## Deployment
1. Backend:
   - `cd backend`
   - `python -m venv .venv && source .venv/bin/activate`
   - `pip install -r requirements.txt`
   - `uvicorn app.main:app --reload`
2. Frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev`
3. Production:
   - Containerize frontend + backend
   - Use managed Postgres
   - Use Redis/Celery for alerts
   - Configure provider API keys via environment variables

## Sample trade ranking and risk logic
See:
- `backend/app/services/ranking.py`
- `backend/app/services/risk.py`
