import { CareerProfile } from '../types'

export const CAREERS: CareerProfile[] = [
  // ── Technology ───────────────────────────────────────────────────────
  {
    id: 'software_engineer',
    title: 'Software Engineer',
    domain: 'Technology',
    emoji: '💻',
    color: '#00D4FF',
    description: 'Design, build, and maintain software systems — from web apps to operating systems.',
    salaryRange: '$85k – $180k',
    growthRate: '+25% by 2032',
    jobDemand: 'Very High',
    requiredSkills: {
      algorithms: 0.9, python: 0.7, javascript: 0.8, sql: 0.65,
      system_design: 0.85, react_web: 0.6, cloud: 0.5, devops: 0.45,
    },
    idealInterests: {
      technology: 0.95, gaming: 0.4, entrepreneurship: 0.5, science: 0.4, engineering: 0.6,
    },
    relevantSubjects: {
      computer_science: 0.95, mathematics: 0.8, physics: 0.4, statistics_subj: 0.5,
    },
    personalityFit: {
      analytical: 0.9, detail_oriented: 0.8, structured: 0.7,
      creative: 0.55, social: 0.35, risk_taking: 0.4, patient: 0.6,
    },
    topCompanies: ['Google', 'Meta', 'Apple', 'Amazon', 'Microsoft', 'Stripe'],
    tags: ['Remote', 'High Growth', 'Tech'],
    alternativeTitles: ['Backend Engineer', 'Full-Stack Dev', 'Platform Engineer'],
    roadmap: [
      {
        phase: 'Foundation', duration: '3–6 months',
        items: ['Master a language (Python/JS)', 'Learn data structures & algorithms', 'Build 3 portfolio projects'],
        resources: [
          { name: 'CS50 Harvard', type: 'course' },
          { name: 'LeetCode', type: 'project' },
          { name: 'The Pragmatic Programmer', type: 'book' },
        ],
      },
      {
        phase: 'Intermediate', duration: '6–12 months',
        items: ['System design fundamentals', 'Databases & SQL mastery', 'Cloud basics (AWS/GCP)', 'Contribute to open source'],
        resources: [
          { name: 'System Design Primer', type: 'course' },
          { name: 'AWS Certified Developer', type: 'cert' },
          { name: 'GitHub portfolio', type: 'project' },
        ],
      },
      {
        phase: 'Advanced', duration: '1–2 years',
        items: ['Lead end-to-end features', 'Mentor juniors', 'Design scalable architecture', 'Interview at FAANG'],
        resources: [
          { name: 'Designing Data-Intensive Apps', type: 'book' },
          { name: 'Mock interviews', type: 'project' },
          { name: 'Tech blog / talks', type: 'project' },
        ],
      },
    ],
    adjacentCareers: ['data_scientist', 'devops_engineer', 'product_manager', 'ml_engineer'],
  },

  {
    id: 'ml_engineer',
    title: 'Machine Learning Engineer',
    domain: 'Data & AI',
    emoji: '🤖',
    color: '#B14FFF',
    description: 'Build and deploy ML models at scale — the bridge between data science and production systems.',
    salaryRange: '$110k – $220k',
    growthRate: '+35% by 2032',
    jobDemand: 'Very High',
    requiredSkills: {
      python: 0.95, machine_learning: 0.95, deep_learning: 0.85, statistics: 0.8,
      sql: 0.7, system_design: 0.7, cloud: 0.65, algorithms: 0.8, data_analysis: 0.75,
    },
    idealInterests: {
      technology: 0.9, science: 0.85, research_academia: 0.7, engineering: 0.6,
    },
    relevantSubjects: {
      mathematics: 0.95, computer_science: 0.9, statistics_subj: 0.95, physics: 0.5,
    },
    personalityFit: {
      analytical: 0.95, structured: 0.75, detail_oriented: 0.8, creative: 0.6,
      patient: 0.75, social: 0.3, risk_taking: 0.45,
    },
    topCompanies: ['OpenAI', 'DeepMind', 'Google Brain', 'Meta AI', 'Tesla', 'Anthropic'],
    tags: ['High Salary', 'Future-proof', 'Research'],
    alternativeTitles: ['AI Engineer', 'Deep Learning Engineer', 'Research Engineer'],
    roadmap: [
      {
        phase: 'Math & Code Foundation', duration: '3–5 months',
        items: ['Linear algebra & calculus', 'Statistics & probability', 'Python proficiency', 'Numpy / Pandas / Matplotlib'],
        resources: [
          { name: 'Mathematics for ML (Coursera)', type: 'course' },
          { name: 'Python for Data Science', type: 'course' },
          { name: 'Hands-on ML (Géron)', type: 'book' },
        ],
      },
      {
        phase: 'ML Fundamentals', duration: '4–6 months',
        items: ['Classical ML (sklearn)', 'Deep learning (PyTorch/TF)', 'Model evaluation & tuning', 'Kaggle competitions'],
        resources: [
          { name: 'fast.ai Deep Learning', type: 'course' },
          { name: 'Kaggle', type: 'project' },
          { name: 'Papers with Code', type: 'project' },
        ],
      },
      {
        phase: 'MLOps & Deployment', duration: '3–6 months',
        items: ['ML pipelines (MLflow, Kubeflow)', 'Docker & Kubernetes', 'Model monitoring', 'Production deployment'],
        resources: [
          { name: 'MLOps Specialisation', type: 'course' },
          { name: 'AWS ML Specialty', type: 'cert' },
          { name: 'Build and deploy 2 ML APIs', type: 'project' },
        ],
      },
    ],
    adjacentCareers: ['data_scientist', 'software_engineer', 'research_scientist'],
  },

  {
    id: 'data_scientist',
    title: 'Data Scientist',
    domain: 'Data & AI',
    emoji: '📊',
    color: '#00FF88',
    description: 'Extract insights from complex data to drive business decisions using statistics and ML.',
    salaryRange: '$90k – $165k',
    growthRate: '+28% by 2032',
    jobDemand: 'Very High',
    requiredSkills: {
      python: 0.9, statistics: 0.95, machine_learning: 0.8, sql: 0.85,
      data_analysis: 0.95, research: 0.7, algorithms: 0.6,
    },
    idealInterests: {
      science: 0.85, technology: 0.75, business: 0.7, research_academia: 0.8, finance: 0.5,
    },
    relevantSubjects: {
      mathematics: 0.9, statistics_subj: 0.95, computer_science: 0.8, economics: 0.5, biology: 0.4,
    },
    personalityFit: {
      analytical: 0.95, detail_oriented: 0.85, structured: 0.7,
      creative: 0.5, patient: 0.8, competitive: 0.5,
    },
    topCompanies: ['Netflix', 'Spotify', 'Airbnb', 'LinkedIn', 'Palantir', 'Goldman Sachs'],
    tags: ['High Demand', 'Cross-Industry', 'Research'],
    alternativeTitles: ['Applied Scientist', 'Quantitative Analyst', 'BI Analyst'],
    roadmap: [
      {
        phase: 'Statistics & Python', duration: '3–4 months',
        items: ['Descriptive & inferential statistics', 'Python: Pandas, NumPy, Matplotlib', 'SQL mastery', 'A/B testing'],
        resources: [{ name: 'Statistics for Data Science', type: 'course' }, { name: 'Mode Analytics SQL', type: 'course' }],
      },
      {
        phase: 'ML & Visualization', duration: '4–6 months',
        items: ['Supervised & unsupervised ML', 'Data storytelling & dashboards', 'Feature engineering', 'End-to-end Kaggle project'],
        resources: [{ name: 'Tableau / Power BI', type: 'cert' }, { name: 'Kaggle notebooks', type: 'project' }],
      },
      {
        phase: 'Domain Specialisation', duration: '6–12 months',
        items: ['Pick an industry (finance, health, e-commerce)', 'Write technical blog posts', 'Build a data portfolio'],
        resources: [{ name: 'Industry case studies', type: 'project' }, { name: 'Medium / Towards DS', type: 'project' }],
      },
    ],
    adjacentCareers: ['ml_engineer', 'financial_analyst', 'research_scientist'],
  },

  {
    id: 'cybersecurity_analyst',
    title: 'Cybersecurity Analyst',
    domain: 'Technology',
    emoji: '🔐',
    color: '#FF3366',
    description: 'Defend systems, networks, and data from cyber threats — digital detective work at scale.',
    salaryRange: '$80k – $150k',
    growthRate: '+32% by 2032',
    jobDemand: 'Very High',
    requiredSkills: {
      cybersecurity: 0.95, networking: 0.85, python: 0.65, algorithms: 0.5,
      system_design: 0.6, cloud: 0.55, linux: 0.75,
    },
    idealInterests: {
      technology: 0.85, gaming: 0.5, politics_society: 0.4, science: 0.45,
    },
    relevantSubjects: {
      computer_science: 0.85, mathematics: 0.65, physics: 0.4, statistics_subj: 0.4,
    },
    personalityFit: {
      analytical: 0.9, detail_oriented: 0.95, structured: 0.8,
      creative: 0.55, patient: 0.7, risk_taking: 0.5, competitive: 0.6,
    },
    topCompanies: ['CrowdStrike', 'Palo Alto Networks', 'NSA', 'FBI', 'Deloitte', 'IBM Security'],
    tags: ['Government', 'Remote', 'High Demand'],
    alternativeTitles: ['Penetration Tester', 'Security Engineer', 'SOC Analyst'],
    roadmap: [
      {
        phase: 'Fundamentals', duration: '2–4 months',
        items: ['Networking basics (TCP/IP, DNS)', 'Linux command line', 'CompTIA Security+', 'TryHackMe beginner paths'],
        resources: [{ name: 'CompTIA Security+', type: 'cert' }, { name: 'TryHackMe', type: 'course' }],
      },
      {
        phase: 'Specialisation', duration: '6–10 months',
        items: ['Ethical hacking & penetration testing', 'SIEM tools (Splunk)', 'Cloud security', 'CTF competitions'],
        resources: [{ name: 'CEH Certification', type: 'cert' }, { name: 'HackTheBox', type: 'project' }],
      },
      {
        phase: 'Expert', duration: '1–2 years',
        items: ['CISSP certification', 'Incident response lead', 'Build security policies', 'Threat intelligence'],
        resources: [{ name: 'CISSP', type: 'cert' }, { name: 'OSCP', type: 'cert' }],
      },
    ],
    adjacentCareers: ['software_engineer', 'devops_engineer'],
  },

  {
    id: 'devops_engineer',
    title: 'DevOps / Cloud Engineer',
    domain: 'Technology',
    emoji: '⚙️',
    color: '#FF8C00',
    description: 'Automate and streamline software delivery, infrastructure, and deployments at massive scale.',
    salaryRange: '$90k – $175k',
    growthRate: '+22% by 2032',
    jobDemand: 'High',
    requiredSkills: {
      devops: 0.95, cloud: 0.9, python: 0.65, networking: 0.6,
      system_design: 0.7, algorithms: 0.45, cybersecurity: 0.5,
    },
    idealInterests: {
      technology: 0.85, engineering: 0.75, entrepreneurship: 0.4,
    },
    relevantSubjects: {
      computer_science: 0.85, mathematics: 0.5, physics: 0.4,
    },
    personalityFit: {
      analytical: 0.8, structured: 0.9, detail_oriented: 0.85,
      patient: 0.7, social: 0.3, creative: 0.4,
    },
    topCompanies: ['HashiCorp', 'Cloudflare', 'GitLab', 'Netflix', 'Uber', 'Shopify'],
    tags: ['Remote', 'Automation', 'Infrastructure'],
    alternativeTitles: ['SRE', 'Platform Engineer', 'Infrastructure Engineer'],
    roadmap: [
      {
        phase: 'Linux & Scripting', duration: '2–3 months',
        items: ['Linux administration', 'Bash & Python scripting', 'Git & version control', 'Networking basics'],
        resources: [{ name: 'Linux Foundation Course', type: 'course' }, { name: 'The Linux Command Line', type: 'book' }],
      },
      {
        phase: 'Cloud & Containers', duration: '4–6 months',
        items: ['Docker & Kubernetes', 'AWS/GCP/Azure certification', 'CI/CD pipelines (GitHub Actions)', 'Terraform (IaC)'],
        resources: [{ name: 'AWS Solutions Architect', type: 'cert' }, { name: 'CKA Kubernetes', type: 'cert' }],
      },
      {
        phase: 'SRE & Observability', duration: '6–12 months',
        items: ['Monitoring (Prometheus, Grafana)', 'Incident management', 'SLO/SLI/SLA design', 'Cost optimisation'],
        resources: [{ name: 'Google SRE Book', type: 'book' }, { name: 'Real infra project', type: 'project' }],
      },
    ],
    adjacentCareers: ['software_engineer', 'cybersecurity_analyst'],
  },

  // ── Design ────────────────────────────────────────────────────────────
  {
    id: 'ux_designer',
    title: 'UX / Product Designer',
    domain: 'Design',
    emoji: '🎨',
    color: '#B14FFF',
    description: 'Design digital experiences people love — research, prototyping, and visual craft combined.',
    salaryRange: '$75k – $145k',
    growthRate: '+18% by 2032',
    jobDemand: 'High',
    requiredSkills: {
      ui_design: 0.9, ux_research: 0.85, figma_adobe: 0.9, graphic_design: 0.65,
      writing: 0.5, research: 0.6,
    },
    idealInterests: {
      arts_design: 0.95, technology: 0.65, psychology: 0.75, education: 0.4, entrepreneurship: 0.4,
    },
    relevantSubjects: {
      visual_arts: 0.85, psychology: 0.75, computer_science: 0.55, social_sciences: 0.4,
    },
    personalityFit: {
      creative: 0.95, empathetic: 0.9, detail_oriented: 0.75,
      analytical: 0.6, social: 0.65, structured: 0.5,
    },
    topCompanies: ['Figma', 'Airbnb', 'Spotify', 'Apple', 'IDEO', 'Canva'],
    tags: ['Creative', 'Remote', 'User-Focused'],
    alternativeTitles: ['Product Designer', 'Interaction Designer', 'UI/UX Designer'],
    roadmap: [
      {
        phase: 'Design Fundamentals', duration: '2–3 months',
        items: ['Typography, colour, layout theory', 'Figma mastery', 'Basic UX principles', 'Redesign 2 existing apps'],
        resources: [{ name: 'Google UX Design Certificate', type: 'cert' }, { name: 'Figma tutorials', type: 'course' }],
      },
      {
        phase: 'Research & Process', duration: '3–5 months',
        items: ['User interviews & usability testing', 'Information architecture', 'Wireframing & prototyping', 'Portfolio with case studies'],
        resources: [{ name: 'The Design of Everyday Things', type: 'book' }, { name: 'Maze (user testing)', type: 'project' }],
      },
      {
        phase: 'Senior Designer', duration: '1–2 years',
        items: ['Design systems ownership', 'Cross-functional leadership', 'Metrics-driven design', 'Mentoring juniors'],
        resources: [{ name: 'Design leadership courses', type: 'course' }, { name: 'Dribbble portfolio', type: 'project' }],
      },
    ],
    adjacentCareers: ['graphic_designer', 'product_manager', 'frontend_focused'],
  },

  // ── Business & Leadership ─────────────────────────────────────────────
  {
    id: 'product_manager',
    title: 'Product Manager',
    domain: 'Business',
    emoji: '🗺️',
    color: '#FFB800',
    description: 'Define and drive product strategy — the CEO of the product, bridging tech, design, and business.',
    salaryRange: '$100k – $200k',
    growthRate: '+19% by 2032',
    jobDemand: 'High',
    requiredSkills: {
      project_management: 0.9, strategy: 0.85, data_analysis: 0.75, leadership: 0.8,
      public_speaking: 0.75, writing: 0.65, marketing: 0.5, research: 0.65,
    },
    idealInterests: {
      technology: 0.75, business: 0.9, psychology: 0.6, entrepreneurship: 0.8,
      science: 0.4, social_impact: 0.5,
    },
    relevantSubjects: {
      business_mgmt: 0.85, computer_science: 0.6, economics: 0.7, psychology: 0.6, statistics_subj: 0.55,
    },
    personalityFit: {
      leadership: 0.9, social: 0.8, analytical: 0.75, creative: 0.65,
      competitive: 0.75, risk_taking: 0.6, structured: 0.65, empathetic: 0.7,
    },
    topCompanies: ['Google', 'Amazon', 'Atlassian', 'Notion', 'Figma', 'Stripe'],
    tags: ['Leadership', 'High Impact', 'Versatile'],
    alternativeTitles: ['Growth PM', 'Technical PM', 'CPO Track'],
    roadmap: [
      {
        phase: 'PM Foundations', duration: '2–4 months',
        items: ['Product thinking & user empathy', 'PRD writing', 'Agile / Scrum basics', 'Shadow a PM'],
        resources: [{ name: 'Inspired by Marty Cagan', type: 'book' }, { name: 'Product School', type: 'course' }],
      },
      {
        phase: 'Execution', duration: '6–12 months',
        items: ['Roadmapping & prioritisation (RICE)', 'Data analysis for decisions', 'Stakeholder communication', 'Launch a product'],
        resources: [{ name: 'Amplitude analytics', type: 'project' }, { name: 'Lenny\'s Newsletter', type: 'project' }],
      },
      {
        phase: 'Strategic PM', duration: '2–3 years',
        items: ['OKR setting & company strategy', 'Build & manage a PM team', 'P&L ownership', 'Industry thought leadership'],
        resources: [{ name: 'Good Strategy Bad Strategy', type: 'book' }, { name: 'Speaking at conferences', type: 'project' }],
      },
    ],
    adjacentCareers: ['software_engineer', 'ux_designer', 'entrepreneur', 'marketing_manager'],
  },

  {
    id: 'entrepreneur',
    title: 'Entrepreneur / Startup Founder',
    domain: 'Entrepreneurship',
    emoji: '🚀',
    color: '#FF8C00',
    description: 'Build companies from scratch — identifying opportunities, rallying teams, and creating markets.',
    salaryRange: '$0 – Unlimited',
    growthRate: 'Market-driven',
    jobDemand: 'High',
    requiredSkills: {
      leadership: 0.9, strategy: 0.85, sales: 0.85, marketing: 0.75,
      public_speaking: 0.8, financial_analysis: 0.6, writing: 0.65, project_management: 0.75,
    },
    idealInterests: {
      entrepreneurship: 0.98, business: 0.85, technology: 0.6, social_impact: 0.6, finance: 0.55,
    },
    relevantSubjects: {
      business_mgmt: 0.8, economics: 0.75, computer_science: 0.5, psychology: 0.55, accounting_subj: 0.5,
    },
    personalityFit: {
      risk_taking: 0.95, leadership: 0.9, competitive: 0.85, ambitious: 0.95,
      creative: 0.8, social: 0.75, patient: 0.65, analytical: 0.65,
    },
    topCompanies: ['YCombinator', 'Techstars', 'Own Company', 'Venture-backed Startups'],
    tags: ['High Risk / High Reward', 'Leadership', 'Unlimited Ceiling'],
    alternativeTitles: ['Founder', 'CEO', 'Solopreneur', 'Intrapreneur'],
    roadmap: [
      {
        phase: 'Ideation & Validation', duration: '1–3 months',
        items: ['Identify a real problem', 'Customer discovery interviews', 'Build MVP (no code / low code)', 'Get first paying customer'],
        resources: [{ name: 'The Mom Test', type: 'book' }, { name: 'Y Combinator Startup School', type: 'course' }],
      },
      {
        phase: 'Build & Launch', duration: '3–12 months',
        items: ['Product-market fit', 'Hire first team member', 'Revenue model & unit economics', 'First marketing channel'],
        resources: [{ name: 'Zero to One', type: 'book' }, { name: 'Product Hunt launch', type: 'project' }],
      },
      {
        phase: 'Scale', duration: '1–5 years',
        items: ['Fundraising (VC / angels)', 'Org building', 'Market expansion', 'Exit strategy'],
        resources: [{ name: 'Venture Deals', type: 'book' }, { name: 'Founder forums', type: 'project' }],
      },
    ],
    adjacentCareers: ['product_manager', 'marketing_manager', 'financial_analyst'],
  },

  {
    id: 'marketing_manager',
    title: 'Marketing Manager',
    domain: 'Business',
    emoji: '📣',
    color: '#FF8C00',
    description: 'Build brands, create demand, and drive growth through creative and data-driven campaigns.',
    salaryRange: '$65k – $130k',
    growthRate: '+10% by 2032',
    jobDemand: 'High',
    requiredSkills: {
      marketing: 0.95, writing: 0.8, data_analysis: 0.65, strategy: 0.75,
      public_speaking: 0.6, creative_writing: 0.6, sales: 0.55,
    },
    idealInterests: {
      business: 0.85, arts_design: 0.6, psychology: 0.7, writing_reading: 0.65, entrepreneurship: 0.6,
    },
    relevantSubjects: {
      business_mgmt: 0.85, psychology: 0.7, economics: 0.5, literature: 0.5, statistics_subj: 0.45,
    },
    personalityFit: {
      creative: 0.8, social: 0.85, competitive: 0.75, empathetic: 0.65,
      ambitious: 0.75, analytical: 0.6,
    },
    topCompanies: ['HubSpot', 'Salesforce', 'Nike', 'P&G', 'WPP', 'Canva'],
    tags: ['Creative', 'Data-Driven', 'Growth'],
    alternativeTitles: ['Growth Marketer', 'Brand Manager', 'CMO Track'],
    roadmap: [
      {
        phase: 'Marketing Basics', duration: '2–3 months',
        items: ['Digital marketing fundamentals', 'Google Ads & Meta Ads', 'SEO basics', 'Email marketing'],
        resources: [{ name: 'Google Digital Garage', type: 'cert' }, { name: 'HubSpot Academy', type: 'cert' }],
      },
      {
        phase: 'Channels & Analytics', duration: '4–6 months',
        items: ['Analytics (GA4, Mixpanel)', 'Content marketing & copywriting', 'Social media strategy', 'A/B testing'],
        resources: [{ name: 'Reforge Growth', type: 'course' }, { name: 'Launch a 90-day campaign', type: 'project' }],
      },
      {
        phase: 'Strategy & Leadership', duration: '1–2 years',
        items: ['Full-funnel strategy', 'Brand positioning', 'Team management', 'Budget ownership'],
        resources: [{ name: 'This Is Marketing (Seth Godin)', type: 'book' }, { name: 'CMO mentorship', type: 'project' }],
      },
    ],
    adjacentCareers: ['product_manager', 'entrepreneur', 'content_creator'],
  },

  // ── Healthcare ────────────────────────────────────────────────────────
  {
    id: 'doctor',
    title: 'Doctor / Physician',
    domain: 'Healthcare',
    emoji: '🩺',
    color: '#FF3366',
    description: 'Diagnose and treat illness, prevent disease, and improve human lives through clinical medicine.',
    salaryRange: '$150k – $400k+',
    growthRate: '+13% by 2032',
    jobDemand: 'Very High',
    requiredSkills: {
      medical_knowledge: 0.98, biology_chem: 0.9, research: 0.7, public_speaking: 0.65, writing: 0.55,
    },
    idealInterests: {
      healthcare: 0.98, science: 0.85, social_impact: 0.75, research_academia: 0.55,
    },
    relevantSubjects: {
      biology: 0.98, chemistry: 0.9, physics: 0.6, mathematics: 0.6, psychology: 0.5, medicine: 0.98,
    },
    personalityFit: {
      empathetic: 0.9, detail_oriented: 0.9, patient: 0.85, structured: 0.8,
      social: 0.65, analytical: 0.8, leadership: 0.6,
    },
    topCompanies: ['Johns Hopkins', 'Mayo Clinic', 'NHS', 'AIIMS', 'WHO', 'Private Practice'],
    tags: ['High Impact', 'Long Training', 'Job Security'],
    alternativeTitles: ['General Practitioner', 'Specialist', 'Surgeon', 'Resident'],
    roadmap: [
      {
        phase: 'Pre-Med / MBBS Years 1–2', duration: '2 years',
        items: ['Anatomy, Physiology, Biochemistry', 'Medical microbiology', 'Pathology fundamentals', 'USMLE Step 1 prep'],
        resources: [{ name: 'First Aid for USMLE', type: 'book' }, { name: 'Anki medical decks', type: 'project' }],
      },
      {
        phase: 'Clinical Rotations', duration: '2–3 years',
        items: ['Hospital wards: Surgery, Medicine, Paediatrics, OB-GYN', 'Differential diagnosis', 'Patient communication', 'USMLE Step 2'],
        resources: [{ name: 'Clinical rotations', type: 'project' }, { name: 'Amboss', type: 'course' }],
      },
      {
        phase: 'Residency & Specialisation', duration: '3–7 years',
        items: ['Choose speciality', 'Residency program', 'Fellowship (if subspecialty)', 'Board certification'],
        resources: [{ name: 'Residency program', type: 'project' }, { name: 'Medical research', type: 'project' }],
      },
    ],
    adjacentCareers: ['research_scientist', 'psychologist'],
  },

  {
    id: 'psychologist',
    title: 'Psychologist / Therapist',
    domain: 'Healthcare',
    emoji: '🧠',
    color: '#B14FFF',
    description: 'Help individuals overcome mental health challenges through evidence-based therapy and research.',
    salaryRange: '$60k – $130k',
    growthRate: '+19% by 2032',
    jobDemand: 'Very High',
    requiredSkills: {
      research: 0.8, writing: 0.7, public_speaking: 0.6, statistics: 0.65, teaching: 0.5,
    },
    idealInterests: {
      psychology: 0.98, healthcare: 0.8, social_impact: 0.85, research_academia: 0.7, education: 0.5,
    },
    relevantSubjects: {
      psychology: 0.98, biology: 0.6, statistics_subj: 0.7, social_sciences: 0.75, medicine: 0.5,
    },
    personalityFit: {
      empathetic: 0.98, patient: 0.9, social: 0.75, analytical: 0.7, detail_oriented: 0.65,
    },
    topCompanies: ['Private Practice', 'NHS', 'NIMH', 'Universities', 'Corporate Wellness'],
    tags: ['High Impact', 'Growing Field', 'Flexible'],
    alternativeTitles: ['Clinical Psychologist', 'Counsellor', 'Therapist', 'Psychiatrist'],
    roadmap: [
      {
        phase: 'Undergraduate', duration: '3–4 years',
        items: ['BSc Psychology', 'Research methods & statistics', 'Volunteer at mental health org', 'Thesis project'],
        resources: [{ name: 'Introduction to Psychology (MIT OCW)', type: 'course' }, { name: 'APA resources', type: 'project' }],
      },
      {
        phase: 'Masters / Doctorate', duration: '2–5 years',
        items: ['Clinical training placement', 'CBT / DBT certification', 'Supervised therapy hours', 'Research publication'],
        resources: [{ name: 'DClinPsy programme', type: 'course' }, { name: 'Therapy supervision', type: 'project' }],
      },
      {
        phase: 'Licensed Practitioner', duration: '1–2 years',
        items: ['Licensing examination', 'Speciality (child, trauma, couples)', 'Private practice setup', 'Continuing education'],
        resources: [{ name: 'Licensing body prep', type: 'cert' }, { name: 'Practice management tools', type: 'project' }],
      },
    ],
    adjacentCareers: ['doctor', 'educator', 'social_scientist'],
  },

  // ── Finance & Law ─────────────────────────────────────────────────────
  {
    id: 'financial_analyst',
    title: 'Financial Analyst / Investment Banker',
    domain: 'Finance',
    emoji: '💹',
    color: '#00FF88',
    description: 'Analyse markets, value businesses, and drive high-stakes financial decisions for corporates and investors.',
    salaryRange: '$80k – $250k+ (with bonus)',
    growthRate: '+9% by 2032',
    jobDemand: 'High',
    requiredSkills: {
      financial_analysis: 0.95, statistics: 0.8, accounting: 0.75, investment: 0.8,
      data_analysis: 0.75, writing: 0.6, public_speaking: 0.65,
    },
    idealInterests: {
      finance: 0.95, business: 0.85, economics: 0.8, research_academia: 0.5, competitive: 0.6,
    },
    relevantSubjects: {
      economics: 0.9, mathematics: 0.85, accounting_subj: 0.9, statistics_subj: 0.75, business_mgmt: 0.8,
    },
    personalityFit: {
      analytical: 0.9, detail_oriented: 0.85, competitive: 0.8, structured: 0.75, patient: 0.65, ambitious: 0.85,
    },
    topCompanies: ['Goldman Sachs', 'JP Morgan', 'Morgan Stanley', 'Blackstone', 'McKinsey', 'Bloomberg'],
    tags: ['High Earning', 'Competitive', 'Global'],
    alternativeTitles: ['Investment Analyst', 'Equity Research', 'Portfolio Manager'],
    roadmap: [
      {
        phase: 'Finance Fundamentals', duration: '3–4 months',
        items: ['Financial accounting', 'Corporate finance (NPV, IRR)', 'Excel financial modelling', 'Bloomberg terminal basics'],
        resources: [{ name: 'CFA Level 1', type: 'cert' }, { name: 'Corporate Finance (Damodaran)', type: 'course' }],
      },
      {
        phase: 'Modelling & Valuation', duration: '4–6 months',
        items: ['DCF & comparable company analysis', 'LBO modelling', 'Python for finance', 'Industry deep dives'],
        resources: [{ name: 'Wall Street Prep', type: 'course' }, { name: '3-statement financial model', type: 'project' }],
      },
      {
        phase: 'Career Growth', duration: '2–5 years',
        items: ['CFA Level 2 & 3', 'Deal experience', 'Portfolio management', 'Client relationships'],
        resources: [{ name: 'CFA Institute', type: 'cert' }, { name: 'Deal tombstones portfolio', type: 'project' }],
      },
    ],
    adjacentCareers: ['data_scientist', 'entrepreneur', 'accountant'],
  },

  {
    id: 'lawyer',
    title: 'Lawyer / Legal Counsel',
    domain: 'Law',
    emoji: '⚖️',
    color: '#FFB800',
    description: 'Advise clients, argue cases, and shape society through the law — advocacy at its highest level.',
    salaryRange: '$70k – $250k+',
    growthRate: '+10% by 2032',
    jobDemand: 'High',
    requiredSkills: {
      legal_research: 0.98, writing: 0.9, public_speaking: 0.85, research: 0.8,
      critical_thinking: 0.9, financial_analysis: 0.4,
    },
    idealInterests: {
      law_justice: 0.98, politics_society: 0.7, social_impact: 0.65, writing_reading: 0.7, business: 0.5,
    },
    relevantSubjects: {
      law_subj: 0.98, history: 0.7, economics: 0.55, psychology: 0.5, social_sciences: 0.6, literature: 0.55,
    },
    personalityFit: {
      analytical: 0.85, competitive: 0.8, social: 0.7, detail_oriented: 0.8,
      structured: 0.75, patient: 0.65, ambitious: 0.8,
    },
    topCompanies: ['Skadden', 'Latham & Watkins', 'Clifford Chance', 'DOJ', 'ACLU', 'In-house Legal'],
    tags: ['Prestigious', 'High Impact', 'Specialisable'],
    alternativeTitles: ['Solicitor', 'Barrister', 'Corporate Counsel', 'Public Defender'],
    roadmap: [
      {
        phase: 'Law School', duration: '3 years (LLB) / 3 years (JD)',
        items: ['Constitutional & contract law', 'Mooting & legal writing', 'Law review or journal', 'Summer associate'],
        resources: [{ name: 'Law school curriculum', type: 'course' }, { name: 'LSAT prep', type: 'cert' }],
      },
      {
        phase: 'Training Contract / Bar', duration: '1–2 years',
        items: ['Training contract / bar exam', 'Practice area rotation', 'Client work', 'Networking'],
        resources: [{ name: 'Bar course', type: 'cert' }, { name: 'Practical Legal Training', type: 'project' }],
      },
      {
        phase: 'Associate to Partner', duration: '5–10 years',
        items: ['Specialise (corporate M&A, IP, litigation)', 'Business development', 'Partner track', 'Build client book'],
        resources: [{ name: 'Legal CPD', type: 'cert' }, { name: 'Mentorship', type: 'project' }],
      },
    ],
    adjacentCareers: ['financial_analyst', 'politician_policy'],
  },

  // ── Engineering & Science ─────────────────────────────────────────────
  {
    id: 'mechanical_engineer',
    title: 'Mechanical Engineer',
    domain: 'Engineering',
    emoji: '⚙️',
    color: '#FF8C00',
    description: 'Design, analyse, and manufacture physical systems — from jet engines to medical devices.',
    salaryRange: '$65k – $130k',
    growthRate: '+7% by 2032',
    jobDemand: 'Medium',
    requiredSkills: {
      physics_applied: 0.9, algorithms: 0.5, statistics: 0.6, research: 0.5, project_management: 0.6, data_analysis: 0.5,
    },
    idealInterests: {
      engineering: 0.95, science: 0.75, technology: 0.65, environment: 0.4,
    },
    relevantSubjects: {
      physics: 0.95, mathematics: 0.95, engineering_subj: 0.95, chemistry: 0.5, computer_science: 0.4,
    },
    personalityFit: {
      analytical: 0.85, detail_oriented: 0.85, structured: 0.8, creative: 0.55, patient: 0.7,
    },
    topCompanies: ['SpaceX', 'Boeing', 'Tesla', 'Rolls-Royce', 'Siemens', 'GE'],
    tags: ['Manufacturing', 'Aerospace', 'Automotive'],
    alternativeTitles: ['Design Engineer', 'R&D Engineer', 'Aerospace Engineer'],
    roadmap: [
      {
        phase: 'Engineering Degree', duration: '4 years',
        items: ['Statics, dynamics, thermodynamics', 'CAD (SolidWorks / AutoCAD)', 'MATLAB & simulation', 'Design project'],
        resources: [{ name: 'Engineering degree', type: 'course' }, { name: 'SolidWorks certification', type: 'cert' }],
      },
      {
        phase: 'Early Career', duration: '2–3 years',
        items: ['Graduate engineer role', 'FEA / CFD tools', 'Industry certifications', 'Prototyping & testing'],
        resources: [{ name: 'Chartered Engineer path', type: 'cert' }, { name: 'Product design project', type: 'project' }],
      },
      {
        phase: 'Senior / Specialist', duration: '3–5 years',
        items: ['Lead engineering projects', 'Patent filing', 'Management or technical specialist', 'Chartered status'],
        resources: [{ name: 'IMechE chartership', type: 'cert' }, { name: 'Project leadership', type: 'project' }],
      },
    ],
    adjacentCareers: ['software_engineer', 'research_scientist'],
  },

  {
    id: 'research_scientist',
    title: 'Research Scientist',
    domain: 'Science',
    emoji: '🔬',
    color: '#00D4FF',
    description: 'Push the boundaries of human knowledge through rigorous experimentation and analysis.',
    salaryRange: '$70k – $140k (academia) / $120k–200k (industry)',
    growthRate: '+14% by 2032',
    jobDemand: 'Medium',
    requiredSkills: {
      research: 0.98, statistics: 0.9, writing: 0.85, python: 0.65,
      data_analysis: 0.8, biology_chem: 0.7, machine_learning: 0.5,
    },
    idealInterests: {
      research_academia: 0.98, science: 0.95, technology: 0.55, education: 0.5,
    },
    relevantSubjects: {
      mathematics: 0.85, statistics_subj: 0.9, biology: 0.7, chemistry: 0.65, physics: 0.7, computer_science: 0.55,
    },
    personalityFit: {
      analytical: 0.95, patient: 0.9, detail_oriented: 0.9, structured: 0.75, creative: 0.6,
    },
    topCompanies: ['MIT', 'Stanford', 'Oxford', 'DeepMind', 'NIH', 'Bell Labs'],
    tags: ['Knowledge Creation', 'Long-Term', 'Publishable'],
    alternativeTitles: ['Principal Scientist', 'Postdoctoral Researcher', 'Lab Director'],
    roadmap: [
      {
        phase: 'Undergraduate Research', duration: '3–4 years',
        items: ['Bachelor\'s with honours thesis', 'Lab internship', 'Conference presentation', 'GRE/GMAT prep'],
        resources: [{ name: 'Undergrad research program', type: 'project' }, { name: 'Research Methods course', type: 'course' }],
      },
      {
        phase: 'PhD', duration: '4–6 years',
        items: ['Original dissertation research', 'Academic papers (aim for 3+)', 'Teaching assistantship', 'International conferences'],
        resources: [{ name: 'PhD program', type: 'course' }, { name: 'Publish on arXiv', type: 'project' }],
      },
      {
        phase: 'Independent Research', duration: '2–5 years',
        items: ['Postdoc or industry lab role', 'Grant writing', 'Own research group', 'Tenure or staff scientist'],
        resources: [{ name: 'Grant writing course', type: 'course' }, { name: 'Research collaboration', type: 'project' }],
      },
    ],
    adjacentCareers: ['ml_engineer', 'data_scientist', 'doctor'],
  },

  // ── Education & Creative ──────────────────────────────────────────────
  {
    id: 'educator',
    title: 'Teacher / Educator',
    domain: 'Education',
    emoji: '📚',
    color: '#00FF88',
    description: 'Shape the next generation by making complex ideas accessible, inspiring curiosity and growth.',
    salaryRange: '$40k – $90k (school) / $80k–150k (EdTech)',
    growthRate: '+8% by 2032',
    jobDemand: 'High',
    requiredSkills: {
      teaching: 0.98, public_speaking: 0.85, writing: 0.75, research: 0.6, leadership: 0.55,
    },
    idealInterests: {
      education: 0.98, social_impact: 0.85, psychology: 0.6, writing_reading: 0.6, research_academia: 0.5,
    },
    relevantSubjects: {
      psychology: 0.65, literature: 0.5, social_sciences: 0.55, mathematics: 0.5, history: 0.5,
    },
    personalityFit: {
      empathetic: 0.95, social: 0.85, patient: 0.9, creative: 0.65, collaborative: 0.85,
    },
    topCompanies: ['Schools', 'Universities', 'Khan Academy', 'Coursera', 'BYJU\'S', 'Duolingo'],
    tags: ['Meaningful', 'Stable', 'Flexible Speciality'],
    alternativeTitles: ['Professor', 'Curriculum Designer', 'EdTech Specialist'],
    roadmap: [
      {
        phase: 'Subject Mastery + Education Degree', duration: '3–4 years',
        items: ['Degree in chosen subject or education', 'Pedagogy training', 'Classroom placement', 'Student teaching'],
        resources: [{ name: 'BEd / PGCE', type: 'cert' }, { name: 'Teach First programme', type: 'project' }],
      },
      {
        phase: 'Qualified Teacher', duration: '1–3 years',
        items: ['NQT / ECT year', 'Develop own curriculum', 'Student mentoring', 'Extracurricular leadership'],
        resources: [{ name: 'CPD courses', type: 'course' }, { name: 'Teaching portfolio', type: 'project' }],
      },
      {
        phase: 'Senior Educator / EdTech', duration: '3–10 years',
        items: ['Head of Department', 'Online course creation', 'EdTech startup contribution', 'Educational research'],
        resources: [{ name: 'NPQML / NPQSL', type: 'cert' }, { name: 'Build Udemy course', type: 'project' }],
      },
    ],
    adjacentCareers: ['psychologist', 'content_creator', 'research_scientist'],
  },

  {
    id: 'content_creator',
    title: 'Content Creator / Digital Writer',
    domain: 'Creative',
    emoji: '🎬',
    color: '#B14FFF',
    description: 'Build audiences, tell stories, and create value through writing, video, and digital media.',
    salaryRange: '$30k – $500k+ (creator economy)',
    growthRate: 'Explosive',
    jobDemand: 'High',
    requiredSkills: {
      creative_writing: 0.9, writing: 0.85, video_photo: 0.7, marketing: 0.65, social_media: 0.8,
    },
    idealInterests: {
      writing_reading: 0.9, arts_design: 0.7, technology: 0.5, travel_culture: 0.65, social_impact: 0.5,
    },
    relevantSubjects: {
      literature: 0.85, visual_arts: 0.6, psychology: 0.5, history: 0.5, social_sciences: 0.4,
    },
    personalityFit: {
      creative: 0.95, social: 0.65, risk_taking: 0.7, ambitious: 0.75, patient: 0.65,
    },
    topCompanies: ['YouTube', 'Substack', 'Medium', 'TikTok', 'Own Brand', 'Agencies'],
    tags: ['Independent', 'Creative Freedom', 'Scalable'],
    alternativeTitles: ['YouTuber', 'Blogger', 'Journalist', 'Copywriter', 'Newsletter Writer'],
    roadmap: [
      {
        phase: 'Find Your Niche', duration: '1–2 months',
        items: ['Pick a topic you can talk about for years', 'Choose 1–2 platforms', 'Publish 30 pieces consistently', 'Study top creators'],
        resources: [{ name: 'Atomic Habits', type: 'book' }, { name: 'MrBeast Creator tips', type: 'project' }],
      },
      {
        phase: 'Grow & Monetise', duration: '6–18 months',
        items: ['SEO for content', 'Email list building', 'First sponsorship', 'Digital product (ebook/course)'],
        resources: [{ name: 'Ahrefs SEO academy', type: 'course' }, { name: 'ConvertKit email', type: 'project' }],
      },
      {
        phase: 'Build a Media Business', duration: '2–5 years',
        items: ['Team of writers/editors', 'Media brand', 'Licensing & syndication', 'Speaking / consulting'],
        resources: [{ name: 'The Creative Penn', type: 'book' }, { name: 'Sponsorship deck', type: 'project' }],
      },
    ],
    adjacentCareers: ['marketing_manager', 'educator', 'entrepreneur'],
  },

  {
    id: 'graphic_designer',
    title: 'Graphic Designer / Visual Artist',
    domain: 'Design',
    emoji: '✏️',
    color: '#B14FFF',
    description: 'Communicate ideas visually — through branding, illustration, typography, and motion design.',
    salaryRange: '$45k – $110k',
    growthRate: '+3% by 2032',
    jobDemand: 'Medium',
    requiredSkills: {
      graphic_design: 0.95, figma_adobe: 0.9, ui_design: 0.55, creative_writing: 0.4, video_photo: 0.5,
    },
    idealInterests: {
      arts_design: 0.98, technology: 0.4, writing_reading: 0.4, entrepreneurship: 0.3,
    },
    relevantSubjects: {
      visual_arts: 0.98, computer_science: 0.3, psychology: 0.45, literature: 0.4,
    },
    personalityFit: {
      creative: 0.98, detail_oriented: 0.75, patient: 0.6, independent: 0.65,
    },
    topCompanies: ['Pentagram', 'TBWA', 'Ogilvy', 'Freelance', 'Canva', 'Agencies'],
    tags: ['Creative', 'Freelance-Friendly', 'Portfolio-Driven'],
    alternativeTitles: ['Brand Designer', 'Motion Designer', 'Illustrator', 'Art Director'],
    roadmap: [
      {
        phase: 'Foundation', duration: '3–6 months',
        items: ['Adobe Illustrator & Photoshop', 'Design principles (colour, typography, grid)', 'Recreate 20 real logos', 'Behance portfolio setup'],
        resources: [{ name: 'Adobe Creative Suite tutorials', type: 'course' }, { name: 'The Elements of Typographic Style', type: 'book' }],
      },
      {
        phase: 'Specialise', duration: '6–12 months',
        items: ['Brand identity projects', 'Motion (After Effects)', 'Client freelance projects', 'Design community presence'],
        resources: [{ name: 'School of Motion', type: 'course' }, { name: 'Dribbble / Behance', type: 'project' }],
      },
      {
        phase: 'Senior / Creative Director', duration: '3–6 years',
        items: ['Art direction', 'Brand strategy input', 'Team management', 'Own studio'],
        resources: [{ name: 'Creative direction courses', type: 'course' }, { name: 'Agency work', type: 'project' }],
      },
    ],
    adjacentCareers: ['ux_designer', 'content_creator', 'marketing_manager'],
  },

  // ── Accounting ────────────────────────────────────────────────────────
  {
    id: 'accountant',
    title: 'Accountant / Auditor',
    domain: 'Finance',
    emoji: '🧾',
    color: '#00FF88',
    description: 'Safeguard financial integrity, ensure compliance, and deliver insights through numbers.',
    salaryRange: '$55k – $120k',
    growthRate: '+6% by 2032',
    jobDemand: 'High',
    requiredSkills: {
      accounting: 0.95, financial_analysis: 0.8, statistics: 0.6, writing: 0.5, data_analysis: 0.55,
    },
    idealInterests: {
      finance: 0.85, business: 0.75, law_justice: 0.4,
    },
    relevantSubjects: {
      accounting_subj: 0.95, mathematics: 0.8, economics: 0.7, business_mgmt: 0.75, law_subj: 0.35,
    },
    personalityFit: {
      detail_oriented: 0.95, structured: 0.9, analytical: 0.85, patient: 0.75, competitive: 0.5,
    },
    topCompanies: ['Deloitte', 'PwC', 'KPMG', 'EY', 'In-house Finance', 'HMRC'],
    tags: ['Stable', 'Global', 'Certification-Driven'],
    alternativeTitles: ['CPA', 'CA', 'Tax Consultant', 'CFO Track'],
    roadmap: [
      {
        phase: 'Accountancy Degree / AAT', duration: '3–4 years',
        items: ['Financial & management accounting', 'Taxation basics', 'Audit fundamentals', 'Excel mastery'],
        resources: [{ name: 'AAT qualification', type: 'cert' }, { name: 'Accounting degree', type: 'course' }],
      },
      {
        phase: 'Professional Qualification', duration: '3 years',
        items: ['ACCA / ACA / CPA exams', 'Training contract', 'Audit or tax client work', 'Excel & accounting software'],
        resources: [{ name: 'ACCA qualification', type: 'cert' }, { name: 'Big 4 graduate scheme', type: 'project' }],
      },
      {
        phase: 'Post-Qualified', duration: '5–10 years',
        items: ['Specialize (tax, audit, forensic)', 'Manager / director track', 'CFO path', 'Own practice'],
        resources: [{ name: 'CPD requirements', type: 'cert' }, { name: 'Business development', type: 'project' }],
      },
    ],
    adjacentCareers: ['financial_analyst', 'lawyer'],
  },
]

export const CAREER_MAP: Record<string, CareerProfile> =
  Object.fromEntries(CAREERS.map((c) => [c.id, c]))
