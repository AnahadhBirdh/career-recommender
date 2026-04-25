import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UserProfile } from '../../types'
import { SKILLS, INTERESTS, SUBJECTS, PERSONALITY_TRAITS, SKILL_CATEGORIES } from '../../data/taxonomy'

interface Props {
  onComplete: (profile: UserProfile) => void
}

const STEPS = ['Skills', 'Interests', 'Subjects', 'Personality']
const STEP_ICONS = ['⚡', '💡', '📚', '🧬']

const slide = {
  initial: (dir: number) => ({ opacity: 0, x: dir > 0 ? 48 : -48 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -48 : 48 }),
}

// ── Step 1: Skills ─────────────────────────────────────────────
function Step1Skills({
  skills, setSkills,
}: { skills: Record<string, number>; setSkills: (v: Record<string, number>) => void }) {
  const toggle = (id: string) => {
    if (skills[id] !== undefined) {
      const next = { ...skills }
      delete next[id]
      setSkills(next)
    } else {
      setSkills({ ...skills, [id]: 0.5 })
    }
  }
  const setLevel = (id: string, val: number) => setSkills({ ...skills, [id]: val })

  const LEVEL_LABELS = ['', 'Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert']
  const LEVEL_COLORS = ['', '#ef4444', '#f59e0b', '#818cf8', '#8b5cf6', '#10b981']

  return (
    <div className="space-y-8">
      <div>
        <div className="section-label mb-2">Step 1 of 4</div>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          What are your <span className="gradient-text">skills?</span>
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-3)' }}>Select skills you have and rate your level. Pick at least one.</p>
      </div>

      {SKILL_CATEGORIES.map((cat) => (
        <div key={cat}>
          <div className="section-label mb-3">{cat}</div>
          <div className="flex flex-wrap gap-2">
            {SKILLS.filter((s) => s.category === cat).map((skill) => {
              const selected = skills[skill.id] !== undefined
              const levelIdx = selected ? Math.round(skills[skill.id] * 4) + 1 : 0
              return (
                <div key={skill.id} className="flex flex-col gap-2">
                  <button
                    onClick={() => toggle(skill.id)}
                    className={`skill-chip ${selected ? 'selected' : ''}`}
                  >
                    <span>{skill.icon}</span>{skill.label}
                  </button>
                  {selected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-1"
                    >
                      <div className="flex justify-between mb-1.5">
                        <span className="text-xs font-mono" style={{ color: 'var(--text-4)' }}>Level</span>
                        <span className="text-xs font-semibold" style={{ color: LEVEL_COLORS[levelIdx] }}>
                          {LEVEL_LABELS[levelIdx]}
                        </span>
                      </div>
                      <input
                        type="range" min="0.1" max="1" step="0.1"
                        value={skills[skill.id]}
                        onChange={(e) => setLevel(skill.id, parseFloat(e.target.value))}
                        className="neo-range w-full"
                        style={{ width: '120px' }}
                      />
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}

      <div className="text-xs font-mono text-center" style={{ color: 'var(--text-4)' }}>
        {Object.keys(skills).length} skill{Object.keys(skills).length !== 1 ? 's' : ''} selected
      </div>
    </div>
  )
}

// ── Step 2: Interests ──────────────────────────────────────────
function Step2Interests({
  interests, setInterests,
}: { interests: string[]; setInterests: (v: string[]) => void }) {
  const toggle = (id: string) => {
    setInterests(interests.includes(id) ? interests.filter((i) => i !== id) : [...interests, id])
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="section-label mb-2">Step 2 of 4</div>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          What <span className="gradient-text">interests</span> you?
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-3)' }}>Select all areas that genuinely excite you.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {INTERESTS.map((item) => {
          const selected = interests.includes(item.id)
          return (
            <motion.button
              key={item.id}
              onClick={() => toggle(item.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="interest-chip"
              style={{
                borderColor: selected ? `${item.color}55` : 'var(--border-2)',
                background: selected ? `${item.color}12` : 'var(--surface)',
                boxShadow: selected ? `0 0 20px ${item.color}18` : 'none',
              }}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-semibold" style={{ color: selected ? item.color : 'var(--text-3)' }}>
                {item.label}
              </span>
              {selected && (
                <span className="w-4 h-4 rounded-full flex items-center justify-center text-xs"
                  style={{ background: `${item.color}22`, color: item.color }}>✓</span>
              )}
            </motion.button>
          )
        })}
      </div>

      <div className="text-xs font-mono text-center" style={{ color: 'var(--text-4)' }}>
        {interests.length} interest{interests.length !== 1 ? 's' : ''} selected
      </div>
    </div>
  )
}

// ── Step 3: Subjects ───────────────────────────────────────────
function Step3Subjects({
  subjects, setSubjects,
}: { subjects: Record<string, number>; setSubjects: (v: Record<string, number>) => void }) {
  const rate = (id: string, val: number) => {
    if (val === 0) {
      const next = { ...subjects }
      delete next[id]
      setSubjects(next)
    } else {
      setSubjects({ ...subjects, [id]: val / 4 })
    }
  }
  const getVal = (id: string) => Math.round((subjects[id] ?? 0) * 4)

  const STAR_COLORS = ['', '#ef4444', '#f59e0b', '#8b5cf6', '#10b981']
  const STAR_LABELS = ['Clear', 'Dislike', 'Neutral', 'Like', 'Strong']

  return (
    <div className="space-y-8">
      <div>
        <div className="section-label mb-2">Step 3 of 4</div>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Your <span className="gradient-text">academic</span> background
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-3)' }}>
          Rate subjects you've studied or enjoy. Skip ones you haven't encountered.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {SUBJECTS.map((subj) => {
          const val = getVal(subj.id)
          return (
            <div key={subj.id} className="holo-card p-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xl">{subj.icon}</span>
                <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{subj.label}</span>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((star) => (
                  <button
                    key={star}
                    onClick={() => rate(subj.id, star)}
                    className="w-7 h-7 rounded-lg text-sm transition-all duration-150"
                    title={STAR_LABELS[star]}
                    style={{
                      background: star <= val && val > 0 ? `${STAR_COLORS[val]}18` : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${star <= val && val > 0 ? `${STAR_COLORS[val]}40` : 'var(--border-2)'}`,
                      color: star <= val && val > 0 ? STAR_COLORS[val] : 'var(--text-4)',
                    }}
                  >
                    {star === 0 ? '×' : '★'}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="text-xs font-mono text-center" style={{ color: 'var(--text-4)' }}>
        {Object.keys(subjects).length} subject{Object.keys(subjects).length !== 1 ? 's' : ''} rated
      </div>
    </div>
  )
}

// ── Step 4: Personality ────────────────────────────────────────
function Step4Personality({
  personality, setPersonality,
}: { personality: Record<string, number>; setPersonality: (v: Record<string, number>) => void }) {
  const set = (id: string, val: number) => setPersonality({ ...personality, [id]: val })

  return (
    <div className="space-y-8">
      <div>
        <div className="section-label mb-2">Step 4 of 4</div>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Your <span className="gradient-text">personality</span>
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-3)' }}>
          Slide to where you genuinely sit — honest answers give better results.
        </p>
      </div>

      <div className="space-y-4">
        {PERSONALITY_TRAITS.map((trait) => {
          const val = personality[trait.id] ?? 0.5
          const pct = Math.round(val * 100)
          return (
            <motion.div
              key={trait.id}
              className="holo-card p-5"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{trait.icon}</span>
                  <span className="text-xs font-mono tracking-wider" style={{ color: 'var(--text-4)' }}>
                    {trait.description.toUpperCase()}
                  </span>
                </div>
                <span className="text-sm font-bold font-mono" style={{
                  color: pct > 60 ? 'var(--primary-xl)' : pct < 40 ? 'var(--accent-l)' : 'rgba(244,243,255,0.5)',
                }}>
                  {pct}%
                </span>
              </div>

              <div className="flex justify-between text-xs mb-3" style={{ color: 'var(--text-3)' }}>
                <span className="max-w-[42%] leading-tight">{trait.leftLabel}</span>
                <span className="max-w-[42%] text-right leading-tight">{trait.rightLabel}</span>
              </div>

              <input
                type="range" min="0" max="1" step="0.05"
                value={val}
                onChange={(e) => set(trait.id, parseFloat(e.target.value))}
                className="neo-range w-full"
              />
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

// ── Main FormWizard ────────────────────────────────────────────
export default function FormWizard({ onComplete }: Props) {
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [skills, setSkills] = useState<Record<string, number>>({})
  const [interests, setInterests] = useState<string[]>([])
  const [subjects, setSubjects] = useState<Record<string, number>>({})
  const [personality, setPersonality] = useState<Record<string, number>>(
    Object.fromEntries(PERSONALITY_TRAITS.map((t) => [t.id, 0.5]))
  )

  const canNext = [
    Object.keys(skills).length >= 1,
    interests.length >= 1,
    true,
    true,
  ][step]

  const goNext = () => {
    if (step < STEPS.length - 1) { setDir(1); setStep(step + 1) }
    else { onComplete({ skills, interests, subjects, personality }) }
  }
  const goPrev = () => { setDir(-1); setStep(step - 1) }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 pt-24 pb-20">
      {/* Step indicator */}
      <div className="w-full max-w-2xl mb-10">
        <div className="flex items-center justify-between relative mb-4">
          <div className="absolute top-[18px] left-0 right-0 h-px" style={{ background: 'var(--border-2)' }} />
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-col items-center gap-2 relative">
              <div className={`step-dot ${i === step ? 'active' : i < step ? 'done' : 'pending'}`}>
                {i < step ? '✓' : STEP_ICONS[i]}
              </div>
              <span className="text-xs font-medium hidden sm:block"
                style={{ color: i === step ? 'var(--primary-xl)' : i < step ? 'var(--success)' : 'var(--text-4)' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
        <div className="neo-progress">
          <div className="neo-progress-bar" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>

      {/* Step content */}
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={slide}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          >
            {step === 0 && <Step1Skills skills={skills} setSkills={setSkills} />}
            {step === 1 && <Step2Interests interests={interests} setInterests={setInterests} />}
            {step === 2 && <Step3Subjects subjects={subjects} setSubjects={setSubjects} />}
            {step === 3 && <Step4Personality personality={personality} setPersonality={setPersonality} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="w-full max-w-2xl mt-10 flex justify-between items-center">
        <button
          onClick={goPrev}
          disabled={step === 0}
          className="btn-ghost px-6 py-2.5 text-sm disabled:opacity-25 disabled:cursor-not-allowed"
          style={{ borderRadius: '10px' }}
        >
          ← Back
        </button>
        <span className="text-xs font-mono" style={{ color: 'var(--text-4)' }}>
          {step + 1} / {STEPS.length}
        </span>
        <motion.button
          whileHover={canNext ? { scale: 1.03, y: -1 } : {}}
          whileTap={canNext ? { scale: 0.97 } : {}}
          onClick={goNext}
          disabled={!canNext}
          className="btn-primary px-8 py-2.5 text-sm disabled:opacity-25 disabled:cursor-not-allowed"
          style={{ borderRadius: '10px' }}
        >
          {step === STEPS.length - 1 ? '✨ Analyse My Profile' : 'Continue →'}
        </motion.button>
      </div>
    </div>
  )
}
