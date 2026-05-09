const ideas = [
  { label: 'Lower-risk income trade', ticker: 'AAPL', risk: 'Low', strategy: 'Cash-Secured Put', confidence: 74 },
  { label: 'Bullish trade', ticker: 'MSFT', risk: 'Medium', strategy: 'Debit Call Spread', confidence: 68 },
  { label: 'Bearish protection', ticker: 'SPY', risk: 'Low', strategy: 'Long Put', confidence: 61 },
  { label: 'High-risk/high-reward trade', ticker: 'NVDA', risk: 'High', strategy: 'Long Call', confidence: 55 }
];

const riskColor = (r: string) => r === 'Low' ? 'bg-emerald-100 text-emerald-700' : r === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-8">
      <section className="max-w-5xl mx-auto space-y-6">
        <header className="bg-white border rounded-2xl p-6 shadow-sm">
          <h1 className="text-3xl font-bold">Options Copilot</h1>
          <p className="mt-2 text-slate-600">Robinhood-meets-ChatGPT guidance for beginner options traders.</p>
          <p className="mt-4 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
            Disclaimer: Not financial advice. No guarantee of profit. Options trading is risky and may result in losses.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-4">
          {ideas.map((idea) => (
            <article key={idea.label} className="bg-white border rounded-xl p-4 shadow-sm space-y-2">
              <div className="flex justify-between items-center">
                <h2 className="font-semibold">{idea.label}</h2>
                <span className={`text-xs px-2 py-1 rounded-full ${riskColor(idea.risk)}`}>{idea.risk} Risk</span>
              </div>
              <p><strong>Ticker:</strong> {idea.ticker}</p>
              <p><strong>Strategy:</strong> {idea.strategy}</p>
              <p><strong>Confidence:</strong> {idea.confidence}/100</p>
              <details className="text-sm text-slate-700">
                <summary className="cursor-pointer font-medium">Tell me what this means</summary>
                <ul className="list-disc ml-6 mt-2 space-y-1">
                  <li>Bet: direction plus time window.</li>
                  <li>Profit: option value rises or expires favorable.</li>
                  <li>Loss: can reach defined max loss shown on trade detail.</li>
                  <li>Exit: pre-set target, stop, or time-based rule.</li>
                  <li>Avoid: low liquidity, earnings uncertainty, oversized position.</li>
                </ul>
              </details>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
