# Options Copilot — Product Requirements Document (MVP)

## 1) Product Vision
Options Copilot helps beginners discover and manage options trades using plain-English guidance, visible risk controls, and clear entry/exit rules.

## 2) Core Outcomes
Users can quickly answer:
- What opportunities should I look at today?
- Is this trade too risky?
- When should I enter/exit?
- How much could I lose?
- What should I avoid?

## 3) Compliance & Safety (Required)
The app must display and persist acknowledgment that:
- It is **not financial advice**.
- It **does not guarantee profits**.
- **Options trading is risky** and can result in significant losses.

## 4) Target User
- Beginner to intermediate retail trader
- Wants guided options ideas and warnings
- Prefers plain-English explanations over technical jargon

## 5) MVP Feature Set
1. Simple onboarding risk profile
2. Daily trade opportunities (curated idea cards)
3. “Tell me what this means” explanation mode
4. Guardrails and warnings
5. Alerts engine
6. Trade ranking engine
7. Beginner-safe strategy subset only
8. Pre-trade execution checklist + risk acknowledgment
9. Portfolio tracker with suggested actions
10. Required screens listed below

## 6) Screens
- Disclaimer (blocking first-run screen)
- Dashboard
- Trade Ideas
- Trade Detail
- Watchlist
- Risk Profile
- Alerts
- Portfolio
- Settings

## 7) Non-Goals (MVP)
- Broker order routing / live trade execution
- Complex multi-leg advanced strategies by default
- Autonomous trading

## 8) Suggested Tech Stack
- Frontend: Next.js + TypeScript + Tailwind
- Backend: FastAPI + SQLAlchemy + Pydantic
- DB: SQLite in MVP (Postgres-ready)
- Data Providers: Polygon/Tradier/Alpaca (adapter interface)
- Notifications: email/SMS/push through provider abstraction

## 9) Success Metrics
- % users completing onboarding
- % trade cards opened in detail mode
- % users viewing warnings before simulated execute
- Alert engagement rate
- 7-day retention
