import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, Tooltip,
} from 'recharts'
import { RecommendationResult } from '../../types'
import { CAREER_MAP } from '../../data/careers'

// ── Confidence badge ──────────────────────────────────────────
const ConfidenceBadge = ({ level }: { level: 'High' | 'Medium' | 'Low' }) => {
  const cfg = {
    High:   { cls: 'badge-green',  label: '✦ High Match' },
    Medium: { cls: 'badge-violet', label: '◇ Good Match' },
    Low:    { cls: 'badge-amber',  label: '◈ Exploratory' },
  }[level]
  return <span className={cfg.cls}>{cfg.label}</span>
}

// ── Score ring ────────────────────────────────────────────────
const ScoreRing = ({ score, size = 80 }: { score: number; size?: number }) => {
  const r = (size - 8) / 2
  const circ = 2 * Math.PI * r
  const dash = (score / 100) * circ
  const color = score >= 70 ? '#10b981' : score >= 50 ? '#8b5cf6' : '#f59e0b'

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="5" />
      <motion.circle
        cx={size/2} cy={size/2} r={r} fill="none" stroke={color}
        strokeWidth="5" strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: circ - dash }}
        transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
        style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
      />
      <text
        x={size/2} y={size/2 + 5} textAnchor="middle"
        style={{
          transform: `rotate(90deg) translate(0, -${size}px)`,
          transformOrigin: `${size/2}px ${size/2}px`,
          fill: color, fontSize: 15, fontWeight: 800,
          fontFamily: 'Plus Jakarta Sans',
        }}
      >
        {score}
      </text>
    </svg>
  )
}

// ── Career card ───────────────────────────────────────────────
const CareerCard = ({ result, rank, isSelected, onClick }: {
  result: RecommendationResult; rank: number; isSelected: boolean; onClick: () => void
}) => {
  const { career, totalScore, confidence } = result
  return (
    <motion.button
      onClick={onClick}
      className="w-full p-4 text-left rounded-2xl transition-all"
      style={{
        background: isSelected ? 'rgba(124,58,237,0.1)' : 'var(--surface)',
        border: isSelected ? '1px solid rgba(124,58,237,0.4)' : '1px solid var(--border-2)',
        boxShadow: isSelected ? '0 0 24px rgba(124,58,237,0.15)' : 'none',
      }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: rank * 0.07 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="flex items-center gap-3">
        {/* Emoji + rank */}
        <div className="flex-shrink-0 relative">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
            style={{ background: `${career.color}14`, border: `1px solid ${career.color}28` }}>
            {career.emoji}
          </div>
          <div className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: isSelected ? 'var(--primary)' : 'var(--surface-3)', color: isSelected ? '#fff' : 'var(--text-3)', fontSize: 10 }}>
            {rank}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <span className="font-bold text-sm" style={{ color: 'var(--text)' }}>{career.title}</span>
            <ConfidenceBadge level={confidence} />
          </div>
          <div className="text-xs font-mono" style={{ color: 'var(--text-4)' }}>
            {career.domain} · {career.salaryRange}
          </div>
        </div>

        {/* Score */}
        <div className="flex-shrink-0">
          <ScoreRing score={totalScore} size={60} />
        </div>
      </div>

      {/* Factor bars */}
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {result.factors.map((f) => (
          <div key={f.factor}>
            <div className="text-xs font-mono mb-1 truncate" style={{ color: 'var(--text-4)', fontSize: 9 }}>
              {f.factor.slice(0,4).toUpperCase()}
            </div>
            <div className="h-1 rounded-full" style={{ background: 'var(--surface-3)' }}>
              <motion.div className="h-1 rounded-full"
                style={{ background: 'var(--primary)', width: `${f.score}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${f.score}%` }}
                transition={{ duration: 0.7, delay: rank * 0.07 + 0.2 }} />
            </div>
          </div>
        ))}
      </div>
    </motion.button>
  )
}

// ── Detail panel ──────────────────────────────────────────────
const DetailPanel = ({ result, onReset }: { result: RecommendationResult; onReset: () => void }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'skillgap' | 'roadmap' | 'adjacent'>('overview')
  const { career, factors, skillGap, strengths, challenges, explanation } = result

  const radarData = factors.map((f) => ({
    factor: f.factor,
    score: f.score,
  }))

  const tabs = [
    { id: 'overview',  label: 'Overview',       icon: '◎' },
    { id: 'skillgap',  label: 'Skill Gap',       icon: '📊' },
    { id: 'roadmap',   label: 'Roadmap',         icon: '🗺️' },
    { id: 'adjacent',  label: 'Similar',         icon: '🔗' },
  ] as const

  const PHASE_COLORS = ['#8b5cf6', '#f59e0b', '#10b981']

  const scoreColor = (s: number) => s >= 70 ? '#10b981' : s >= 50 ? '#8b5cf6' : '#f59e0b'

  return (
    <motion.div
      className="rounded-2xl overflow-hidden"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      {/* Header */}
      <div className="p-6 pb-4" style={{ borderBottom: '1px solid var(--border-2)' }}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="text-3xl w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: `${career.color}14`, border: `1px solid ${career.color}28` }}>
              {career.emoji}
            </div>
            <div>
              <h2 className="text-xl font-bold" style={{ color: 'var(--text)' }}>{career.title}</h2>
              <div className="flex items-center gap-2 flex-wrap mt-1">
                <span className="text-xs font-mono" style={{ color: 'var(--text-4)' }}>{career.domain}</span>
                <span style={{ color: 'var(--border)' }}>·</span>
                <span className="text-xs font-semibold" style={{ color: career.color }}>{career.salaryRange}</span>
                <span style={{ color: 'var(--border)' }}>·</span>
                <span className="badge-violet text-xs">{career.growthRate}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center flex-shrink-0">
            <ScoreRing score={result.totalScore} size={84} />
            <div className="text-xs font-mono mt-0.5" style={{ color: 'var(--text-4)' }}>match</div>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-3)' }}>{explanation}</p>
      </div>

      {/* Tab bar */}
      <div className="px-4 pt-3 flex gap-1" style={{ borderBottom: '1px solid var(--border-2)' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="px-3 py-2.5 text-xs font-semibold rounded-t-lg transition-all relative"
            style={{
              color: activeTab === tab.id ? 'var(--primary-xl)' : 'var(--text-4)',
              background: activeTab === tab.id ? 'rgba(124,58,237,0.08)' : 'transparent',
              borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent',
            }}
          >
            <span className="mr-1">{tab.icon}</span>{tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="p-5">
        <AnimatePresence mode="wait">
          {/* ── Overview ── */}
          {activeTab === 'overview' && (
            <motion.div key="overview"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <div className="section-label mb-3">Decision Breakdown</div>
                  <ResponsiveContainer width="100%" height={220}>
                    <RadarChart data={radarData} margin={{ top: 8, right: 20, bottom: 8, left: 20 }}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="factor" tick={{ fill: 'rgba(244,243,255,0.45)', fontSize: 10 }} />
                      <Radar name="Match" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.12} strokeWidth={2} />
                      <Tooltip
                        formatter={(val: number) => [`${val}%`, 'Match Score']}
                        contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)' }}
                        labelStyle={{ color: 'var(--primary-xl)' }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-3">
                  <div className="section-label mb-3">Factor Scores</div>
                  {factors.map((f) => (
                    <div key={f.factor}>
                      <div className="flex justify-between mb-1.5">
                        <div>
                          <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{f.factor}</span>
                          <span className="text-xs font-mono ml-2" style={{ color: 'var(--text-4)' }}>
                            {Math.round(f.weight * 100)}%
                          </span>
                        </div>
                        <span className="text-sm font-bold" style={{ color: scoreColor(f.score) }}>
                          {f.score}%
                        </span>
                      </div>
                      <div className="neo-progress">
                        <motion.div className="neo-progress-bar"
                          initial={{ width: 0 }}
                          animate={{ width: `${f.score}%` }}
                          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }} />
                      </div>
                      {f.topMatches.length > 0 && (
                        <div className="text-xs mt-1" style={{ color: 'rgba(16,185,129,0.7)' }}>
                          ✓ {f.topMatches.join(' · ')}
                        </div>
                      )}
                      {f.gaps.length > 0 && (
                        <div className="text-xs" style={{ color: 'rgba(245,158,11,0.7)' }}>
                          △ {f.gaps.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ height: 1, background: 'var(--border-2)' }} />

              {/* Strengths & Challenges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl"
                  style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)' }}>
                  <div className="section-label mb-3" style={{ color: 'rgba(16,185,129,0.6)' }}>Your Strengths</div>
                  {strengths.length > 0 ? strengths.map((s, i) => (
                    <div key={i} className="flex items-start gap-2 mb-2 text-sm" style={{ color: 'var(--text-2)' }}>
                      <span style={{ color: '#34d399' }}>✓</span>{s}
                    </div>
                  )) : (
                    <div className="text-xs" style={{ color: 'var(--text-4)' }}>No strong matches yet — add more skills!</div>
                  )}
                </div>

                <div className="p-4 rounded-xl"
                  style={{ background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.15)' }}>
                  <div className="section-label mb-3" style={{ color: 'rgba(245,158,11,0.6)' }}>Areas to Develop</div>
                  {challenges.length > 0 ? challenges.map((c, i) => (
                    <div key={i} className="flex items-start gap-2 mb-2 text-sm" style={{ color: 'var(--text-2)' }}>
                      <span style={{ color: '#fbbf24' }}>△</span>{c}
                    </div>
                  )) : (
                    <div className="text-xs" style={{ color: 'var(--text-4)' }}>Great alignment — no major gaps!</div>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Salary', value: career.salaryRange, icon: '💰' },
                  { label: 'Growth', value: career.growthRate, icon: '📈' },
                  { label: 'Demand', value: career.jobDemand, icon: '🔥' },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 rounded-xl text-center"
                    style={{ background: 'rgba(124,58,237,0.05)', border: '1px solid var(--border-2)' }}>
                    <div className="text-xl mb-1.5">{stat.icon}</div>
                    <div className="text-xs font-semibold mb-0.5" style={{ color: 'var(--text)' }}>{stat.value}</div>
                    <div className="section-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── Skill Gap ── */}
          {activeTab === 'skillgap' && (
            <motion.div key="skillgap"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <div>
                <div className="section-label mb-1">Skill Gap Analysis</div>
                <p className="text-xs" style={{ color: 'var(--text-4)' }}>
                  Required skills for {career.title} vs your current level.
                </p>
              </div>

              {skillGap.map((item, i) => (
                <motion.div key={item.skillId}
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-4 rounded-xl"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border-2)' }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{item.skillLabel}</span>
                    <div className="flex gap-3 text-xs font-mono">
                      <span style={{ color: 'rgba(139,92,246,0.8)' }}>You: {Math.round(item.userLevel * 100)}%</span>
                      <span style={{ color: 'var(--text-4)' }}>Need: {Math.round(item.importance * 100)}%</span>
                    </div>
                  </div>
                  <div className="relative h-4 rounded-full overflow-hidden" style={{ background: 'var(--surface-3)' }}>
                    <div className="absolute inset-0 rounded-full"
                      style={{ width: `${item.importance * 100}%`, background: 'rgba(124,58,237,0.1)', borderRight: '2px solid rgba(124,58,237,0.3)' }} />
                    <motion.div className="absolute inset-0 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${item.userLevel * 100}%` }}
                      transition={{ duration: 0.7, delay: i * 0.05 }}
                      style={{
                        background: item.gap < 0.2
                          ? 'linear-gradient(90deg,#10b981,#34d399)'
                          : item.gap < 0.5
                          ? 'linear-gradient(90deg,#8b5cf6,#a78bfa)'
                          : 'linear-gradient(90deg,#ef4444,#f87171)',
                      }}
                    />
                    {item.gap > 0.1 && (
                      <div className="absolute inset-0 flex items-center justify-end pr-2">
                        <span className="text-xs font-bold" style={{ color: 'rgba(255,255,255,0.6)', fontSize: 9 }}>
                          Gap {Math.round(item.gap * 100)}%
                        </span>
                      </div>
                    )}
                  </div>
                  {item.gap > 0.3 && (
                    <div className="mt-1 text-xs" style={{ color: 'rgba(245,158,11,0.7)' }}>
                      Priority skill — invest time here first
                    </div>
                  )}
                  {item.gap <= 0.1 && (
                    <div className="mt-1 text-xs" style={{ color: 'rgba(16,185,129,0.7)' }}>✓ Strong match</div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* ── Roadmap ── */}
          {activeTab === 'roadmap' && (
            <motion.div key="roadmap"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div>
                <div className="section-label mb-1">Learning Roadmap</div>
                <p className="text-xs" style={{ color: 'var(--text-4)' }}>
                  A structured path to {career.title}.
                </p>
              </div>

              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-px"
                  style={{ background: 'linear-gradient(180deg, rgba(124,58,237,0.4), transparent)' }} />

                {career.roadmap.map((phase, i) => (
                  <motion.div key={phase.phase}
                    initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-5 mb-7 relative"
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{ background: `${PHASE_COLORS[i % 3]}18`, border: `1px solid ${PHASE_COLORS[i % 3]}40`, color: PHASE_COLORS[i % 3] }}>
                      {i + 1}
                    </div>

                    <div className="flex-1 pb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-bold text-sm" style={{ color: 'var(--text)' }}>{phase.phase}</h4>
                        <span className="text-xs px-2 py-0.5 rounded-full font-mono"
                          style={{ background: `${PHASE_COLORS[i % 3]}10`, border: `1px solid ${PHASE_COLORS[i % 3]}25`, color: PHASE_COLORS[i % 3] }}>
                          {phase.duration}
                        </span>
                      </div>

                      <div className="space-y-1.5 mb-4">
                        {phase.items.map((item, j) => (
                          <div key={j} className="flex items-start gap-2 text-xs" style={{ color: 'var(--text-2)' }}>
                            <span style={{ color: PHASE_COLORS[i % 3], marginTop: 2 }}>▸</span>{item}
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {phase.resources.map((r, j) => {
                          const ICONS = { course: '🎓', book: '📖', project: '🛠️', cert: '🏅' }
                          return (
                            <span key={j} className="text-xs px-2.5 py-1 rounded-lg"
                              style={{ background: 'var(--surface-3)', border: '1px solid var(--border-2)', color: 'var(--text-3)' }}>
                              {ICONS[r.type]} {r.name}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── Adjacent Careers ── */}
          {activeTab === 'adjacent' && (
            <motion.div key="adjacent"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div>
                <div className="section-label mb-1">Similar Careers</div>
                <p className="text-xs" style={{ color: 'var(--text-4)' }}>
                  Related paths worth exploring alongside {career.title}.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.adjacentCareers.map((id) => {
                  const adj = CAREER_MAP[id]
                  if (!adj) return null
                  return (
                    <motion.div key={id} className="holo-card p-4"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                          style={{ background: `${adj.color}14`, border: `1px solid ${adj.color}22` }}>
                          {adj.emoji}
                        </div>
                        <div>
                          <div className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{adj.title}</div>
                          <div className="text-xs font-mono" style={{ color: 'var(--text-4)' }}>{adj.domain}</div>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed mb-2" style={{ color: 'var(--text-3)' }}>
                        {adj.description.slice(0, 85)}…
                      </p>
                      <div className="text-xs font-semibold" style={{ color: adj.color }}>{adj.salaryRange}</div>
                    </motion.div>
                  )
                })}
              </div>

              {result.adjacentCareers[0] && CAREER_MAP[result.adjacentCareers[0]] && (
                <div className="p-4 rounded-xl"
                  style={{ background: 'rgba(124,58,237,0.05)', border: '1px solid var(--border)' }}>
                  <div className="text-xs" style={{ color: 'var(--text-3)' }}>
                    💡 <strong style={{ color: 'var(--primary-xl)' }}>Pro tip:</strong>{' '}
                    Many professionals combine skills from {career.title} and{' '}
                    {CAREER_MAP[result.adjacentCareers[0]].title} — cross-discipline expertise stands out.
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 pt-3 flex justify-between items-center"
        style={{ borderTop: '1px solid var(--border-2)' }}>
        <button onClick={onReset} className="btn-ghost px-4 py-2 text-xs" style={{ borderRadius: '8px' }}>
          ← Start Over
        </button>
        <div className="text-xs font-mono" style={{ color: 'var(--text-4)' }}>
          CareerAI · Cosine Similarity ML
        </div>
      </div>
    </motion.div>
  )
}

// ── Analysing screen ──────────────────────────────────────────
export const AnalysingScreen = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
    {/* Spinner */}
    <div className="relative w-20 h-20 mb-8">
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ border: '2px solid var(--border-2)' }}
      />
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ border: '2px solid transparent', borderTopColor: 'var(--primary)', borderRightColor: 'var(--primary-l)' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute inset-0 flex items-center justify-center text-2xl">🧠</div>
    </div>

    <h2 className="text-2xl font-bold gradient-text mb-3">Analysing Your Profile</h2>
    <p className="text-sm mb-6" style={{ color: 'var(--text-3)' }}>Running ML recommendation engine…</p>

    <div className="space-y-2 text-xs font-mono text-left" style={{ color: 'var(--text-4)' }}>
      {['Computing cosine similarity…', 'Applying feature weights…', 'Generating skill gap analysis…', 'Building learning roadmaps…'].map((txt, i) => (
        <motion.div key={txt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.35 }}
          className="flex items-center gap-2">
          <span style={{ color: 'var(--primary)' }}>▸</span>{txt}
        </motion.div>
      ))}
    </div>
  </div>
)

// ── Main Results page ─────────────────────────────────────────
export default function ResultsPage({
  results, onReset,
}: { results: RecommendationResult[]; onReset: () => void }) {
  const [selected, setSelected] = useState(0)

  return (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div className="text-center mb-8"
          initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="section-label mb-2">Analysis Complete</div>
          <h1 className="text-3xl md:text-4xl font-extrabold gradient-text-animated mb-2">
            Your Career Matches
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-3)' }}>
            Ranked by cosine similarity across skills, interests, subjects & personality
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Career list */}
          <div className="lg:col-span-2 space-y-2.5">
            <div className="section-label mb-2">Top Matches</div>
            {results.map((r, i) => (
              <CareerCard
                key={r.career.id}
                result={r}
                rank={i + 1}
                isSelected={i === selected}
                onClick={() => setSelected(i)}
              />
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-3">
            <div className="section-label mb-2">Career Deep-Dive</div>
            <AnimatePresence mode="wait">
              <DetailPanel
                key={results[selected]?.career.id}
                result={results[selected]}
                onReset={onReset}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
