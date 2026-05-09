def rank_trade(
    risk_reward: float,
    liquidity_score: float,
    pop: float,
    iv_score: float,
    dte_score: float,
    trend_score: float,
    earnings_penalty: float,
    user_profile_fit: float,
) -> float:
    return (
        0.22 * risk_reward
        + 0.16 * liquidity_score
        + 0.18 * pop
        + 0.09 * iv_score
        + 0.09 * dte_score
        + 0.11 * trend_score
        - 0.08 * earnings_penalty
        + 0.13 * user_profile_fit
    )
