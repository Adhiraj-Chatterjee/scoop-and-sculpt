import {money} from '../catalog'
export default function RadialGauge({price,kcal}){
  return <output className="flex gap-4 items-center" aria-live="polite">
    <div className="gauge shadow-neu-pressed">
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" pathLength="100" strokeDasharray="100" strokeDashoffset={100-Math.min(100,kcal/8.2)} strokeLinecap="round" fill="none" stroke="var(--rose)" strokeWidth="5"/>
      </svg>
      <b>{kcal}</b>kcal
    </div>
    <div><small>Total</small><strong className="block font-display text-3xl">{money(price)}</strong></div>
  </output>
}
