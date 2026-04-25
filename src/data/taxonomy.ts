import { SkillItem, InterestItem, SubjectItem, PersonalityTrait } from '../types'

// ── Skills ────────────────────────────────────────────────────────────
export const SKILLS: SkillItem[] = [
  // Programming
  { id: 'python', label: 'Python', category: 'Programming', icon: '🐍' },
  { id: 'javascript', label: 'JavaScript / TypeScript', category: 'Programming', icon: '⚡' },
  { id: 'java_cpp', label: 'Java / C++', category: 'Programming', icon: '☕' },
  { id: 'sql', label: 'SQL & Databases', category: 'Programming', icon: '🗄️' },
  { id: 'algorithms', label: 'Algorithms & Data Structures', category: 'Programming', icon: '🔁' },
  { id: 'system_design', label: 'System Design', category: 'Programming', icon: '🏗️' },
  // ML & Data
  { id: 'machine_learning', label: 'Machine Learning', category: 'AI & Data', icon: '🤖' },
  { id: 'deep_learning', label: 'Deep Learning / Neural Nets', category: 'AI & Data', icon: '🧠' },
  { id: 'data_analysis', label: 'Data Analysis', category: 'AI & Data', icon: '📊' },
  { id: 'statistics', label: 'Statistics & Probability', category: 'AI & Data', icon: '📈' },
  // Web & Cloud
  { id: 'react_web', label: 'React / Web Frameworks', category: 'Web & Cloud', icon: '🌐' },
  { id: 'cloud', label: 'Cloud Computing (AWS/GCP/Azure)', category: 'Web & Cloud', icon: '☁️' },
  { id: 'devops', label: 'DevOps & CI/CD', category: 'Web & Cloud', icon: '⚙️' },
  { id: 'cybersecurity', label: 'Cybersecurity', category: 'Web & Cloud', icon: '🔒' },
  { id: 'networking', label: 'Networking & Protocols', category: 'Web & Cloud', icon: '📡' },
  // Design
  { id: 'ui_design', label: 'UI Design', category: 'Design', icon: '🎨' },
  { id: 'ux_research', label: 'UX Research', category: 'Design', icon: '🔍' },
  { id: 'graphic_design', label: 'Graphic Design', category: 'Design', icon: '✏️' },
  { id: 'figma_adobe', label: 'Figma / Adobe Suite', category: 'Design', icon: '🖌️' },
  // Business
  { id: 'project_management', label: 'Project Management', category: 'Business', icon: '📋' },
  { id: 'financial_analysis', label: 'Financial Analysis', category: 'Business', icon: '💹' },
  { id: 'marketing', label: 'Marketing & Growth', category: 'Business', icon: '📣' },
  { id: 'sales', label: 'Sales & Negotiation', category: 'Business', icon: '🤝' },
  { id: 'strategy', label: 'Strategic Planning', category: 'Business', icon: '♟️' },
  { id: 'leadership', label: 'Leadership & Team Management', category: 'Business', icon: '👑' },
  // Communication
  { id: 'public_speaking', label: 'Public Speaking', category: 'Communication', icon: '🎤' },
  { id: 'writing', label: 'Writing & Content', category: 'Communication', icon: '✍️' },
  { id: 'teaching', label: 'Teaching & Mentoring', category: 'Communication', icon: '🏫' },
  // Science & Medicine
  { id: 'research', label: 'Research Methods', category: 'Science', icon: '🔬' },
  { id: 'biology_chem', label: 'Biology / Chemistry Lab Skills', category: 'Science', icon: '🧪' },
  { id: 'medical_knowledge', label: 'Medical / Clinical Knowledge', category: 'Science', icon: '🩺' },
  { id: 'physics_applied', label: 'Applied Physics / Engineering', category: 'Science', icon: '⚛️' },
  // Creative
  { id: 'creative_writing', label: 'Creative Writing / Storytelling', category: 'Creative', icon: '📖' },
  { id: 'video_photo', label: 'Video / Photography', category: 'Creative', icon: '🎬' },
  { id: 'music_audio', label: 'Music / Audio Production', category: 'Creative', icon: '🎵' },
  // Law & Finance
  { id: 'legal_research', label: 'Legal Research & Analysis', category: 'Law & Finance', icon: '⚖️' },
  { id: 'accounting', label: 'Accounting & Auditing', category: 'Law & Finance', icon: '🧾' },
  { id: 'investment', label: 'Investment & Portfolio Analysis', category: 'Law & Finance', icon: '💰' },
]

// ── Interests ─────────────────────────────────────────────────────────
export const INTERESTS: InterestItem[] = [
  { id: 'technology', label: 'Technology & Innovation', icon: '💻', color: '#00D4FF' },
  { id: 'science', label: 'Science & Discovery', icon: '🔭', color: '#00FF88' },
  { id: 'healthcare', label: 'Healthcare & Wellness', icon: '❤️', color: '#FF3366' },
  { id: 'business', label: 'Business & Commerce', icon: '💼', color: '#FFB800' },
  { id: 'arts_design', label: 'Arts & Design', icon: '🎭', color: '#B14FFF' },
  { id: 'education', label: 'Education & Teaching', icon: '📚', color: '#00D4FF' },
  { id: 'law_justice', label: 'Law & Justice', icon: '⚖️', color: '#FFB800' },
  { id: 'finance', label: 'Finance & Economics', icon: '📈', color: '#00FF88' },
  { id: 'engineering', label: 'Engineering & Making', icon: '🔧', color: '#FF8C00' },
  { id: 'environment', label: 'Environment & Nature', icon: '🌿', color: '#00FF88' },
  { id: 'social_impact', label: 'Social Impact & NGO', icon: '🌍', color: '#00D4FF' },
  { id: 'gaming', label: 'Gaming & VR/AR', icon: '🎮', color: '#B14FFF' },
  { id: 'music', label: 'Music & Audio', icon: '🎵', color: '#FF3366' },
  { id: 'writing_reading', label: 'Writing & Literature', icon: '📝', color: '#FFB800' },
  { id: 'travel_culture', label: 'Travel & Culture', icon: '✈️', color: '#00D4FF' },
  { id: 'sports_fitness', label: 'Sports & Fitness', icon: '🏋️', color: '#00FF88' },
  { id: 'psychology', label: 'Psychology & Mindfulness', icon: '🧠', color: '#B14FFF' },
  { id: 'politics_society', label: 'Politics & Society', icon: '🏛️', color: '#FFB800' },
  { id: 'entrepreneurship', label: 'Entrepreneurship & Startups', icon: '🚀', color: '#FF8C00' },
  { id: 'research_academia', label: 'Research & Academia', icon: '🎓', color: '#00D4FF' },
]

// ── Subjects ──────────────────────────────────────────────────────────
export const SUBJECTS: SubjectItem[] = [
  { id: 'mathematics', label: 'Mathematics', icon: '∑' },
  { id: 'computer_science', label: 'Computer Science', icon: '💻' },
  { id: 'physics', label: 'Physics', icon: '⚛️' },
  { id: 'chemistry', label: 'Chemistry', icon: '🧪' },
  { id: 'biology', label: 'Biology', icon: '🧬' },
  { id: 'economics', label: 'Economics', icon: '📊' },
  { id: 'psychology', label: 'Psychology', icon: '🧠' },
  { id: 'history', label: 'History & Civics', icon: '🏛️' },
  { id: 'literature', label: 'Literature & English', icon: '📖' },
  { id: 'visual_arts', label: 'Visual Arts', icon: '🎨' },
  { id: 'music_subj', label: 'Music', icon: '🎵' },
  { id: 'law_subj', label: 'Law & Legal Studies', icon: '⚖️' },
  { id: 'medicine', label: 'Medicine & Health Sciences', icon: '🏥' },
  { id: 'business_mgmt', label: 'Business & Management', icon: '💼' },
  { id: 'statistics_subj', label: 'Statistics & Data Science', icon: '📈' },
  { id: 'engineering_subj', label: 'Engineering', icon: '🔧' },
  { id: 'social_sciences', label: 'Sociology / Political Science', icon: '🌍' },
  { id: 'env_science', label: 'Environmental Science', icon: '🌿' },
  { id: 'languages', label: 'Foreign Languages', icon: '🗣️' },
  { id: 'accounting_subj', label: 'Accounting & Finance', icon: '🧾' },
]

// ── Personality Traits ────────────────────────────────────────────────
export const PERSONALITY_TRAITS: PersonalityTrait[] = [
  {
    id: 'analytical',
    leftLabel: 'Intuitive / Go with gut',
    rightLabel: 'Analytical / Data-driven',
    description: 'How you prefer to make decisions',
    icon: '🔍',
  },
  {
    id: 'creative',
    leftLabel: 'Prefer established methods',
    rightLabel: 'Love inventing new approaches',
    description: 'Your appetite for creative thinking',
    icon: '💡',
  },
  {
    id: 'social',
    leftLabel: 'Recharge alone / Introverted',
    rightLabel: 'Energised by people / Extroverted',
    description: 'Social energy preference',
    icon: '👥',
  },
  {
    id: 'leadership',
    leftLabel: 'Prefer individual contribution',
    rightLabel: 'Love leading and directing others',
    description: 'Leadership drive',
    icon: '👑',
  },
  {
    id: 'detail_oriented',
    leftLabel: 'Big picture thinker',
    rightLabel: 'Precision and detail lover',
    description: 'How you approach tasks',
    icon: '🎯',
  },
  {
    id: 'risk_taking',
    leftLabel: 'Safety & stability first',
    rightLabel: 'Thrill of risk & uncertainty',
    description: 'Comfort with uncertainty',
    icon: '⚡',
  },
  {
    id: 'empathetic',
    leftLabel: 'Logic-first decision maker',
    rightLabel: 'Deeply empathetic & people-focused',
    description: 'People vs. logic orientation',
    icon: '❤️',
  },
  {
    id: 'structured',
    leftLabel: 'Flexible & spontaneous',
    rightLabel: 'Highly organised & structured',
    description: 'Preference for order',
    icon: '📋',
  },
  {
    id: 'competitive',
    leftLabel: 'Collaborative & supportive',
    rightLabel: 'Competitive & achievement-driven',
    description: 'Competition motivation',
    icon: '🏆',
  },
  {
    id: 'patient',
    leftLabel: 'Want immediate results',
    rightLabel: 'Patient with long-term payoffs',
    description: 'Time horizon preference',
    icon: '⌛',
  },
]

export const SKILL_CATEGORIES = [...new Set(SKILLS.map((s) => s.category))]
