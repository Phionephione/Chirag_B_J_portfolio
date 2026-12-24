export const profile = {
  name: 'CHIRAG B J', role: 'Full-Stack Engineer', location: 'Bengaluru, India',
  email: 'chiragbj8@gmail.com', github: 'https://github.com/Phionephione',
  linkedin: 'https://linkedin.com/in/chirag-bj', website: 'https://chiragbj.vercel.app',
};
export const stats = [
  { target: 25, prefix: '+', suffix: '%', label: 'inference speed gained on NVIDIA Jetson at ADVI Group' },
  { target: 95, prefix: '', suffix: '%', label: 'accuracy — adaptive cruise-control simulator' },
  { target: 40, prefix: '−', suffix: '%', label: 'developer onboarding time with Docker & Kubernetes' },
  { target: 5, prefix: '', suffix: '', label: 'production builds shipped in one 10-day sprint' },
];
export const credentials = [
  ['Building Generative AI-Powered Applications with Python','IBM · Coursera','Feb 2026',true,'Designing and shipping GenAI applications with Python.'],
  ['What Is Generative AI?','LinkedIn Learning','Aug 2024',true,"The foundations of generative AI and where it's heading."],
  ['MongoDB Atlas Search','MongoDB','Jan 2024',true,'Full-text search, indexing and relevance on Atlas.'],
  ['AWS Solutions Architecture Job Simulation','Forage · AWS','Virtual job simulation',false,'Designing cloud architectures the way AWS solutions architects do.'],
  ['Deloitte Australia Technology Job Simulation','Forage · Deloitte Australia','Virtual job simulation',false,'Technology consulting work, simulated by Deloitte Australia.'],
  ['Electronic Arts Software Engineering Job Simulation','Forage · Electronic Arts','Virtual job simulation',false,"Software engineering tasks from the team behind EA's games."],
  ['Tata GenAI Data Analytics Job Simulation','Forage · Tata','Virtual job simulation',false,'GenAI-powered data analytics, simulated by Tata.'],
  ['Datacom Software Development Job Simulation','Forage · Datacom','Virtual job simulation',false,'Software development work, simulated by Datacom.'],
  ['City of Moreton Bay Web Development Job Simulation','Forage · City of Moreton Bay','Virtual job simulation',false,'Web development for a real city council, simulated end to end.'],
] as const;
export const projects = [
  { no:'/ 01 — LIVE IN PRODUCTION', title:'Strategic-AI', serif:'Forecast', cls:'p1',
    desc:'A macroeconomic forecasting tool that turns raw indicators into clear, decision-ready outlooks — interactive visualisations, scenario thinking and a dashboard built for speed of comprehension.',
    chips:['React','TypeScript','AI Forecasting','Data Viz'], live:'https://strategic-ai.vercel.app', liveLabel:'strategic-ai.vercel.app ↗',
    rows:[['The problem','Macro indicators scattered across sources, hard to compare or act on.'],['The build','Typed React + TypeScript dashboard with interactive charts and forecast views, end to end.'],['Status','Live in production on Vercel — open it and explore.']] },
  { no:'/ 02 — LIVE IN PRODUCTION', title:'Job-AI', serif:'Aggregator', cls:'p2',
    desc:'A real-time job aggregator that pulls listings together and surfaces the right roles fast — one clean, searchable feed instead of ten tabs and ten logins.',
    chips:['React','TypeScript','Real-time','APIs'], live:'https://job-ai-sigma.vercel.app', liveLabel:'job-ai-sigma.vercel.app ↗',
    rows:[['The problem','Job hunting means checking the same boards again and again.'],['The build','Aggregated, searchable feed wired to live listing APIs, tuned for fast search-and-scan.'],['Status','Live in production on Vercel — search a role and see.']] },
  { no:'/ 03 — SUB-500MS AI MODERATION', title:'Void', serif:'Speak', cls:'p3',
    desc:'An AI-moderated community platform where Gemini AI keeps conversations healthy in real time — Flask and PostgreSQL under the hood, engineered for responses that feel instant.',
    chips:['Flask','PostgreSQL','Gemini AI','<500ms'], live:'https://github.com/Phionephione', liveLabel:'View on GitHub ↗',
    rows:[['The problem','Communities break down when moderation lags behind posting.'],['The build','Flask + PostgreSQL backend with Gemini AI checking content live.'],['Result','Moderated responses in under half a second, end to end.']] },
];
export const bars: [string, number][] = [['TypeScript',92],['React.js',90],['Prompt Engineering',94],['Python / Flask',84],['PostgreSQL / MongoDB',83],['Node.js',82],['Docker & Kubernetes',80],['AWS',78]];
export const allSkills = ['TypeScript','React','Node.js','Python','Flask','AWS','Docker','Kubernetes','CI/CD','PostgreSQL','MongoDB','Prompt Engineering','Cursor','Claude Code','Gemini AI','NVIDIA Jetson','Atlas Search','REST APIs'];
export const marquee = ['React','TypeScript','AI-Native','Edge ML','Node.js','Python','AWS','Docker','Kubernetes','Gemini AI','PostgreSQL','Prompt Engineering'];
