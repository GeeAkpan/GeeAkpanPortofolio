import type { Stat } from '../data/roles'

export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <div className="facts">
      {stats.map((f) => (
        <div key={f.label}>
          <b>{f.value}</b>
          <span>{f.label}</span>
        </div>
      ))}
    </div>
  )
}
