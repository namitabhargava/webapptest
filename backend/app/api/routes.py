from datetime import date, timedelta
from fastapi import APIRouter
from app.schemas.trades import TradeIdea
from app.services.risk import risk_rating, risk_score

router = APIRouter()

@router.get("/health")
def health() -> dict:
    return {"status": "ok"}

@router.get("/trade-ideas", response_model=list[TradeIdea])
def trade_ideas() -> list[TradeIdea]:
    score = risk_score(8, 21, 2.1, 54, False)
    return [
        TradeIdea(
            ticker="AAPL",
            strategy="Cash-Secured Put",
            entry_range="$1.85 - $2.10 credit",
            expiration_date=date.today() + timedelta(days=28),
            strike_price=180.0,
            estimated_max_profit=210.0,
            estimated_max_loss=17790.0,
            breakeven_price=177.9,
            confidence_score=73,
            risk_rating=risk_rating(score),
            why_it_makes_sense="You want income and are willing to buy shares at a discount.",
            what_could_go_wrong="Stock drops sharply; assignment can create a large drawdown.",
            warnings=["Not financial advice", "Max loss can be substantial", "Earnings in 9 days"],
        )
    ]
