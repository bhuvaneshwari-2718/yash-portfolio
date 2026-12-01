import { useState } from 'react'
import { Copy, ExternalLink } from 'lucide-react'
import { excerpts } from '../data/excerpts'

const examples = {
  SQL: {
    explanation: 'An analytical view joins illustrative subscriptions and payments, aggregates by month and uses a window function to compare consecutive months.',
    code: `CREATE VIEW monthly_revenue AS
WITH monthly AS (
    SELECT DATE_FORMAT(p.paid_at, '%Y-%m') AS month,
           SUM(p.amount) AS revenue
    FROM subscriptions AS s
    JOIN payments AS p ON p.subscription_id = s.id
    WHERE p.status = 'paid'
    GROUP BY DATE_FORMAT(p.paid_at, '%Y-%m')
)
SELECT month, revenue,
       LAG(revenue) OVER (ORDER BY month) AS prior_revenue
FROM monthly;`,
  },
  Python: {
    explanation: 'Clean and aggregate an illustrative monthly series, engineer a rolling feature for exploratory analysis, and evaluate ARIMA on a six-month holdout.',
    code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from statsmodels.tsa.arima.model import ARIMA

rows = pd.read_csv("example_payments.csv", parse_dates=["date"])
clean = rows.dropna(subset=["date", "amount"]).drop_duplicates("id")
monthly = clean.set_index("date")["amount"].resample("MS").sum()
rolling = monthly.rolling(3).mean()
sns.lineplot(x=rolling.index, y=rolling.values)
plt.ylabel("Three-month mean")

train, holdout = monthly.iloc[:-6], monthly.iloc[-6:]
forecast = ARIMA(train, order=(1, 1, 1)).fit().forecast(6)
nonzero = holdout.ne(0)
mape = np.abs((holdout[nonzero] - forecast[nonzero]) / holdout[nonzero]).mean()
print(f"Holdout MAPE: {mape:.2%}")`,
  },
}

const tokenPattern = /('.*?'|".*?"|\b(?:CREATE|VIEW|AS|WITH|SELECT|FROM|JOIN|ON|WHERE|GROUP BY|OVER|ORDER BY|import|from|print|SUM|LAG|ARIMA)\b|\b\d+\b)/g

export default function Showcase() {
  const [language, setLanguage] = useState<keyof typeof examples>('SQL')
  const [status, setStatus] = useState('')
  const [original, setOriginal] = useState(false)
  const source = excerpts[language]
  const example = original ? source : examples[language]
  return <div className="panel showcase">
    <div className="gallery-caption"><div className="switches">{(['SQL', 'Python'] as const).map(item => <button aria-pressed={item === language} key={item} onClick={() => { setLanguage(item); setStatus('') }}>{item}</button>)}</div>
      <button className="button secondary small" onClick={async () => {
        try { await navigator.clipboard.writeText(example.code); setStatus('Copied') }
        catch { setStatus('Select the code to copy it manually.') }
      }}><Copy size={15}/> Copy code</button>
    </div>
    <div className="switches example-type" aria-label="Example source"><button aria-pressed={!original} onClick={() => { setOriginal(false); setStatus('') }}>Illustrative example</button><button aria-pressed={original} onClick={() => { setOriginal(true); setStatus('') }}>Original SaaS excerpt</button></div>
    <p>{example.explanation}</p>
    <pre tabIndex={0} aria-label={language + ' example'}><code>{example.code.split(tokenPattern).map((token, index) => index % 2 ? <span className="syntax" key={index}>{token}</span> : token)}</code></pre>
    {original && <a className="sub-link" href={source.source} target="_blank" rel="noreferrer">View source <ExternalLink size={14}/></a>}
    <span role="status">{status}</span>
  </div>
}
