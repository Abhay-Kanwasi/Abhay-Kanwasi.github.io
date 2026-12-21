interface Props {
  impact?: Record<string, string | number>
}

export default function ImpactLine({ impact }: Props) {
  if (!impact) return null
  const entries = Object.entries(impact)
  return (
    <div className="pt-1 pl-3 sm:pl-6">
      <span className="text-slate-300">impact</span>
      <span className="text-slate-500"> = {'{'}</span>
      {entries.map(([key, value], i) => (
        <span key={key}>
          <span className="text-cyan-400/80">"{key}"</span>
          <span className="text-slate-500">: </span>
          <span className="text-emerald-400">
            {typeof value === 'number' ? value : `"${value}"`}
          </span>
          {i < entries.length - 1 && <span className="text-slate-500">, </span>}
        </span>
      ))}
      <span className="text-slate-500">{'}'}</span>
    </div>
  )
}
