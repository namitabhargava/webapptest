def risk_score(max_loss_pct: float, dte: int, bid_ask_spread_pct: float, iv_rank: float, earnings_soon: bool) -> int:
    score = 100
    score -= min(40, max_loss_pct * 0.8)
    if dte < 7:
        score -= 20
    elif dte < 14:
        score -= 10
    if bid_ask_spread_pct > 8:
        score -= 15
    elif bid_ask_spread_pct > 4:
        score -= 8
    if iv_rank > 80:
        score -= 10
    if earnings_soon:
        score -= 12
    return max(0, min(100, int(score)))


def risk_rating(score: int) -> str:
    if score >= 70:
        return "Low"
    if score >= 45:
        return "Medium"
    return "High"
