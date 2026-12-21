import { useEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'
import { impactStats } from '../data/content'
import SectionReveal from './SectionReveal'
import { useArticles } from '../context/ArticlesContext'

// Medium's RSS feed only returns the latest 10 posts, so at the cap the real total may be higher
const FEED_LIMIT = 10

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const controls = animate(0, value, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, value, suffix])

  return <span ref={ref}>0{suffix}</span>
}

export default function StatsStrip() {
  const { articles } = useArticles()
  const articleCount = articles?.length ?? FEED_LIMIT
  const stats = [
    ...impactStats,
    {
      value: articleCount,
      suffix: articleCount >= FEED_LIMIT ? '+' : '',
      label: 'articles_written',
    },
  ]
  return (
    <section className="px-4 pb-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionReveal>
          <p className="mb-4 font-mono text-sm text-slate-500">
            <span className="text-emerald-400">$</span> cat impact.json
          </p>
          <div className="grid grid-cols-2 gap-3 font-mono sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-slate-700/50 bg-slate-800/30 px-4 py-4"
              >
                <p className="text-2xl font-bold text-cyan-400 sm:text-3xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
