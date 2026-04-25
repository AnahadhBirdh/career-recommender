import {
  CareerProfile, DecisionFactor, RecommendationResult,
  SkillGapItem, UserProfile,
} from '../types'
import { CAREERS } from '../data/careers'
import { SKILLS, INTERESTS, SUBJECTS, PERSONALITY_TRAITS } from '../data/taxonomy'

// ── Weight configuration (must sum to 1) ─────────────────────────────
const WEIGHTS = {
  skills: 0.38,
  interests: 0.28,
  personality: 0.20,
  subjects: 0.14,
}

// ── Math helpers ──────────────────────────────────────────────────────
function dotProduct(a: Record<string, number>, b: Record<string, number>): number {
  let sum = 0
  for (const key of Object.keys(b)) {
    sum += (a[key] ?? 0) * b[key]
  }
  return sum
}

function magnitude(v: Record<string, number>): number {
  return Math.sqrt(Object.values(v).reduce((s, x) => s + x * x, 0))
}

function cosineSimilarity(
  userVec: Record<string, number>,
  careerVec: Record<string, number>,
): number {
  const dot = dotProduct(userVec, careerVec)
  const magU = magnitude(userVec)
  const magC = magnitude(careerVec)
  if (magU === 0 || magC === 0) return 0
  return Math.min(dot / (magU * magC), 1)
}

// ── Interest vector: user selections → weighted vector ────────────────
function buildInterestVector(selectedIds: string[]): Record<string, number> {
  const vec: Record<string, number> = {}
  INTERESTS.forEach((i) => {
    vec[i.id] = selectedIds.includes(i.id) ? 1 : 0
  })
  return vec
}

// ── Score a career against user profile ──────────────────────────────
function scoreCareer(
  career: CareerProfile,
  user: UserProfile,
  interestVec: Record<string, number>,
): {
  skill: number; interest: number; personality: number; subject: number; total: number
} {
  const skill = cosineSimilarity(user.skills, career.requiredSkills)
  const interest = cosineSimilarity(interestVec, career.idealInterests)
  const personality = cosineSimilarity(user.personality, career.personalityFit)
  const subject = cosineSimilarity(user.subjects, career.relevantSubjects)

  const total =
    WEIGHTS.skills * skill +
    WEIGHTS.interests * interest +
    WEIGHTS.personality * personality +
    WEIGHTS.subjects * subject

  return { skill, interest, personality, subject, total }
}

// ── Compute skill gap items ───────────────────────────────────────────
function computeSkillGap(career: CareerProfile, user: UserProfile): SkillGapItem[] {
  const entries = Object.entries(career.requiredSkills)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8)

  return entries.map(([skillId, importance]) => {
    const userLevel = user.skills[skillId] ?? 0
    const gap = Math.max(0, importance - userLevel)
    const skill = SKILLS.find((s) => s.id === skillId)
    return {
      skillId,
      skillLabel: skill?.label ?? skillId,
      importance,
      userLevel,
      gap,
    }
  })
}

// ── Build decision factor breakdown ──────────────────────────────────
function buildFactors(
  career: CareerProfile,
  user: UserProfile,
  interestVec: Record<string, number>,
  scores: { skill: number; interest: number; personality: number; subject: number },
): DecisionFactor[] {
  // ── Skills factor ──
  const skillMatches = Object.entries(career.requiredSkills)
    .filter(([id, imp]) => imp >= 0.6 && (user.skills[id] ?? 0) >= 0.5)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([id]) => SKILLS.find((s) => s.id === id)?.label ?? id)

  const skillGaps = Object.entries(career.requiredSkills)
    .filter(([id, imp]) => imp >= 0.6 && (user.skills[id] ?? 0) < 0.4)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([id]) => SKILLS.find((s) => s.id === id)?.label ?? id)

  // ── Interests factor ──
  const interestMatches = Object.entries(career.idealInterests)
    .filter(([id, rel]) => rel >= 0.5 && (interestVec[id] ?? 0) > 0)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([id]) => INTERESTS.find((i) => i.id === id)?.label ?? id)

  const interestGaps = Object.entries(career.idealInterests)
    .filter(([id, rel]) => rel >= 0.65 && (interestVec[id] ?? 0) === 0)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([id]) => INTERESTS.find((i) => i.id === id)?.label ?? id)

  // ── Personality factor ──
  const personalityMatches = Object.entries(career.personalityFit)
    .filter(([id, fit]) => fit >= 0.7 && (user.personality[id] ?? 0) >= 0.6)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([id]) => PERSONALITY_TRAITS.find((t) => t.id === id)?.rightLabel ?? id)

  const personalityGaps = Object.entries(career.personalityFit)
    .filter(([id, fit]) => fit >= 0.75 && (user.personality[id] ?? 0) < 0.4)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([id]) => PERSONALITY_TRAITS.find((t) => t.id === id)?.rightLabel ?? id)

  // ── Subject factor ──
  const subjectMatches = Object.entries(career.relevantSubjects)
    .filter(([id, rel]) => rel >= 0.6 && (user.subjects[id] ?? 0) >= 0.5)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([id]) => SUBJECTS.find((s) => s.id === id)?.label ?? id)

  const subjectGaps = Object.entries(career.relevantSubjects)
    .filter(([id, rel]) => rel >= 0.7 && (user.subjects[id] ?? 0) < 0.3)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([id]) => SUBJECTS.find((s) => s.id === id)?.label ?? id)

  return [
    { factor: 'Skills', score: Math.round(scores.skill * 100), weight: WEIGHTS.skills, topMatches: skillMatches, gaps: skillGaps },
    { factor: 'Interests', score: Math.round(scores.interest * 100), weight: WEIGHTS.interests, topMatches: interestMatches, gaps: interestGaps },
    { factor: 'Personality', score: Math.round(scores.personality * 100), weight: WEIGHTS.personality, topMatches: personalityMatches, gaps: personalityGaps },
    { factor: 'Subjects', score: Math.round(scores.subject * 100), weight: WEIGHTS.subjects, topMatches: subjectMatches, gaps: subjectGaps },
  ]
}

// ── Generate explanation text ────────────────────────────────────────
function generateExplanation(
  career: CareerProfile,
  factors: DecisionFactor[],
  totalScore: number,
): string {
  const topFactor = [...factors].sort((a, b) => b.score - a.score)[0]
  const skillFactor = factors.find((f) => f.factor === 'Skills')!
  const personalityFactor = factors.find((f) => f.factor === 'Personality')!

  const fitLevel = totalScore >= 70 ? 'an excellent' : totalScore >= 50 ? 'a strong' : 'a potential'
  const topMatchStr = topFactor.topMatches.length > 0
    ? ` Your ${topFactor.factor.toLowerCase()} align strongly — especially ${topFactor.topMatches[0]}.`
    : ''
  const skillStr = skillFactor.topMatches.length > 0
    ? ` Technically, your ${skillFactor.topMatches.slice(0, 2).join(' and ')} skills are a clear asset.`
    : ''
  const personalityStr = personalityFactor.topMatches.length > 0
    ? ` Your personality — particularly being ${personalityFactor.topMatches[0].toLowerCase()} — is well-suited to the demands of this role.`
    : ''

  return `Based on your profile, ${career.title} represents ${fitLevel} fit (${totalScore}% match).${topMatchStr}${skillStr}${personalityStr}`
}

// ── Generate strengths & challenges ──────────────────────────────────
function generateStrengthsAndChallenges(
  career: CareerProfile,
  factors: DecisionFactor[],
): { strengths: string[]; challenges: string[] } {
  const strengths: string[] = []
  const challenges: string[] = []

  factors.forEach((f) => {
    if (f.topMatches.length > 0 && f.score >= 50) {
      strengths.push(`${f.factor}: ${f.topMatches.slice(0, 2).join(', ')}`)
    }
    if (f.gaps.length > 0 && f.score < 60) {
      challenges.push(`${f.factor}: needs ${f.gaps.slice(0, 2).join(', ')}`)
    }
  })

  if (career.roadmap[0]?.items[0]) {
    challenges.push(`Start with: ${career.roadmap[0].items[0]}`)
  }

  return { strengths: strengths.slice(0, 4), challenges: challenges.slice(0, 3) }
}

// ── Confidence level ─────────────────────────────────────────────────
function getConfidence(score: number): 'High' | 'Medium' | 'Low' {
  if (score >= 68) return 'High'
  if (score >= 48) return 'Medium'
  return 'Low'
}

// ── Main recommend function ───────────────────────────────────────────
export function recommend(user: UserProfile, topN = 5): RecommendationResult[] {
  const interestVec = buildInterestVector(user.interests)

  const scored = CAREERS.map((career) => {
    const rawScores = scoreCareer(career, user, interestVec)
    const totalScore = Math.round(rawScores.total * 100)
    const factors = buildFactors(career, user, interestVec, rawScores)
    const skillGap = computeSkillGap(career, user)
    const explanation = generateExplanation(career, factors, totalScore)
    const { strengths, challenges } = generateStrengthsAndChallenges(career, factors)
    const confidence = getConfidence(totalScore)

    const result: RecommendationResult = {
      career,
      totalScore,
      factors,
      skillGap,
      strengths,
      challenges,
      explanation,
      confidence,
      adjacentCareers: career.adjacentCareers,
    }
    return result
  })

  return scored
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, topN)
}

// ── Feature importance (for the "ML explanation" panel) ──────────────
export function getFeatureImportance(user: UserProfile): { label: string; importance: number }[] {
  const filledSkills = Object.values(user.skills).filter((v) => v > 0).length
  const filledSubjects = Object.values(user.subjects).filter((v) => v > 0).length
  const filledPersonality = Object.values(user.personality).filter((v) => v > 0).length

  const total = filledSkills + user.interests.length + filledSubjects + filledPersonality || 1

  return [
    { label: 'Skills', importance: Math.round((filledSkills / total) * 100) },
    { label: 'Interests', importance: Math.round((user.interests.length / total) * 100) },
    { label: 'Subjects', importance: Math.round((filledSubjects / total) * 100) },
    { label: 'Personality', importance: Math.round((filledPersonality / total) * 100) },
  ]
}
