from pydantic import BaseModel
from datetime import date
from typing import List

class TradeIdea(BaseModel):
    ticker: str
    strategy: str
    entry_range: str
    expiration_date: date
    strike_price: float
    estimated_max_profit: float
    estimated_max_loss: float
    breakeven_price: float
    confidence_score: int
    risk_rating: str
    why_it_makes_sense: str
    what_could_go_wrong: str
    warnings: List[str]
