/** Public content source. Edit this file to update the site without touching layout components.
 * Employment figures and achievements: supplied CVs. Projects: public GitHub READMEs.
 * Reconciliation notes: FACTS_TO_CONFIRM.md.
 */
export const profile = {
  name: 'Reshma CR',
  eyebrow: 'SENIOR QA AUTOMATION ENGINEER  /  SDET',
  roles: ['QA Automation', 'SDET', 'AI Quality Engineering'],
  headline: 'Engineering quality. Automating confidence.',
  summary: 'I design scalable test automation, strengthen release confidence, and bring engineering discipline to AI-assisted quality workflows.',
  location: 'Berlin, Germany',
  authorization: 'German work permit',
  email: 'reshmacr95@gmail.com',
  linkedin: 'https://www.linkedin.com/in/reshma-cr-8a0b28129/',
  github: 'https://github.com/chinchu12',
  resume: '/Reshma_CR_Resume.pdf',
} as const;

export const impact = [
  { value: '40%', caption: 'Faster regression execution', detail: 'Parallel Playwright suites integrated into Jenkins, GitHub Actions and Docker.' },
  { value: '3', caption: 'Additional brands', detail: 'Reusable testing framework and shared components adopted by three new brands.' },
  { value: '3', caption: 'Delivery hubs aligned', detail: 'Standardized test structure, regression approach and team onboarding.' },
  { value: '7+', caption: 'Years in QA and automation', detail: 'Experience across iGaming, FinTech, SaaS and enterprise software. See fact notes.' },
] as const;

export type Project = {
 slug: string; number: string; title: string; label: string; intro: string;
 problem: string; approach: string; result: string; insight: string;
 tags: string[]; features: {title: string; text: string}[];
 pipeline: string[]; repo: string; accent: 'cyan' | 'violet';
};

export const projects: Project[] = [
  {
    slug:'release-quality-agent', number:'01', title:'AI-Powered Release Quality Agent',
    label:'RELEASE INTELLIGENCE / RAG / DETERMINISTIC RISK',
    intro:'From failed Playwright tests to a reasoned, traceable release recommendation.',
    problem:'A CI failure tells a team what broke, but not whether the failure represents a product risk, a known automation issue, or a reason to stop a release.',
    approach:'Playwright runs in GitHub Actions; a structured summary reaches n8n. The workflow combines exact failure history, semantically similar incidents retrieved from Pinecone, Gemini-assisted classification and optional Jira context. Explicit JavaScript rules—not an AI model—calculate the final risk recommendation.',
    result:'Produces READY, REVIEW REQUIRED or BLOCK RELEASE recommendations with failure classification, evidence and risk level. The repository demonstrates an intentionally failing SauceDemo test; it is not a live production system.',
    insight:'AI helps investigate and classify. Rules make the release call.',
    tags:['Playwright','TypeScript','GitHub Actions','n8n','Gemini','Pinecone','RAG','Jira'],
    features:[
      {title:'Evidence-rich investigation',text:'Combines failed-test summaries, structured incident history and Pinecone semantic retrieval.'},
      {title:'Human-auditable decisions',text:'A deterministic risk engine maps classification and severity to a release recommendation.'},
      {title:'CI-to-report pipeline',text:'GitHub Actions passes results downstream even when the controlled test fails.'},
      {title:'Reusable failure memory',text:'Analyzed failure knowledge can be stored for later retrieval and comparison.'},
    ],
    pipeline:['Playwright','GitHub Actions','n8n','History + RAG','Gemini + Jira','Risk rules','Release report'],
    repo:'https://github.com/chinchu12/release-quality-agent', accent:'cyan'
  },
  {
    slug:'playwright-ai-quality-framework', number:'02', title:'Playwright AI Quality Framework',
    label:'SELF-HEALING / DOM EVIDENCE / AI GUARDRAILS',
    intro:'Safer locator recovery with context, validation and a complete audit trail.',
    problem:'Blind AI-generated locator changes can disguise real bugs or let tests interact with the wrong element.',
    approach:'When a Playwright action fails, the framework captures failure context and DOM evidence, asks a local Ollama/Gemma 3 model for classification and candidate locator, then validates the target against DOM evidence, a 0.90 confidence threshold and action compatibility before retrying. Unsupported or unsafe suggestions are rejected.',
    result:'Supports guarded click, fill, check and select operations; records healing attempts and creates incident reports. AI is optional, and normal Playwright failures are preserved when it is disabled.',
    insight:'A plausible AI suggestion is not a verified selector.',
    tags:['Playwright','TypeScript','Ollama','Gemma 3','Page Object Model','GitHub Actions'],
    features:[
      {title:'Confidence guardrail',text:'A configurable 0.90 threshold rejects lower-confidence AI suggestions.'},
      {title:'DOM-grounded recovery',text:'A suggested locator must be present in captured DOM evidence.'},
      {title:'Action-compatible checks',text:'A fill action cannot heal to a button; the target must suit the intended operation.'},
      {title:'Traceable outcomes',text:'Audit logs and Markdown incident reports document the proposed and actual recovery.'},
    ],
    pipeline:['Locator fails','Capture context','AI suggestion','DOM evidence','Confidence ≥ 0.90','Retry / reject','Audit report'],
    repo:'https://github.com/chinchu12/playwright-ai-quality-framework', accent:'violet'
  }
];

export const experience = [
  { company:'Msquare Automation Solutions', title:'AI Automation Intern', date:'Aug 2026 — Present', location:'Not specified',
    highlights:['Designed n8n workflows connecting REST APIs, webhooks and AI agents for business processes.','Explored RAG and Pinecone-backed knowledge workflows; tested and debugged integrations before deployment.'],
    tech:['n8n','REST APIs','Pinecone','AI Agents'] },
  { company:'Synovatech', title:'Senior QA Automation Engineer', date:'Sep 2025 — Jul 2026', location:'Sliema, Malta',
    highlights:['Designed a reusable Playwright/TypeScript framework for UI, API and visual testing; aligned three new brands and three delivery hubs.','Reduced regression execution time by 40% through parallelized CI pipelines and Docker.','Strengthened release decisions with risk-based testing, TestRail reporting and Kafka/data validation.'],
    tech:['Playwright','TypeScript','Jenkins','GitHub Actions','Kafka'] },
  { company:'SpinCity Solutions', title:'QA Automation Engineer', date:'Apr 2024 — Aug 2025', location:'Sliema, Malta',
    highlights:['Extended Playwright C#/.NET and NUnit automation across brand-specific experiences.','Validated REST/gRPC payment flows, third-party integrations, mobile journeys and stability under load.'],
    tech:['C#','.NET','NUnit','REST','gRPC','JMeter','K6'] },
  { company:'RS2 Software p.l.c.', title:'Automation Test Analyst', date:'Mar 2023 — Apr 2024', location:'Mosta, Malta',
    highlights:['Built Cypress/TypeScript UI and REST checks on CI pipelines for financial-services workflows.','Verified transaction accuracy using SQL and Kafka event-stream testing across distributed services.'],
    tech:['Cypress','TypeScript','SQL','Kafka','GitLab CI'] },
  { company:'Alpha Cloud Labs Pvt. Ltd.', title:'SDET', date:'Nov 2019 — Jan 2022', location:'Chennai, India',
    highlights:['Built Java/Selenium Page Object Model regression and smoke automation integrated into Jenkins.','Created a Python image-recognition application to quantify brand-element visibility in live Formula 1 gaming coverage.'],
    tech:['Java','Selenium','Jenkins','Python'] },
];

export const expertise = [
 {name:'Test automation', items:['Playwright','Cypress','Selenium WebDriver','NUnit','Page Object Model']},
 {name:'Programming', items:['TypeScript','JavaScript','C#','Java','Python','SQL']},
 {name:'API & integration', items:['REST APIs','gRPC','Postman','Kafka','SQL / MySQL']},
 {name:'CI/CD & infrastructure', items:['GitHub Actions','Jenkins','GitLab CI','Azure DevOps','Docker','Kubernetes','AWS']},
 {name:'Performance & quality', items:['JMeter','K6','Jira','TestRail','BrowserStack','Exploratory testing']},
 {name:'AI-assisted workflows', items:['n8n','Gemini','Claude','Ollama','Pinecone','RAG','AI Agents']},
];

export const qualityApproach = [
 {num:'01', name:'Understand risk', detail:'Map workflows, failure modes, acceptance criteria and what a release could break.'},
 {num:'02', name:'Design the strategy', detail:'Choose the right coverage across exploratory, UI, API, data and integration layers.'},
 {num:'03', name:'Engineer automation', detail:'Build readable, modular checks with reliable data and maintainable page models.'},
 {num:'04', name:'Integrate into delivery', detail:'Make test results available at the right CI/CD checkpoints and across teams.'},
 {num:'05', name:'Interpret evidence', detail:'Distinguish product defects from environment, data and automation problems.'},
 {num:'06', name:'Improve reliability', detail:'Use feedback and guarded AI assistance without sacrificing traceability.'},
];

export const education = [
 { degree:'Master of Computer Applications', institution:'The Kavery College of Engineering', place:'Salem, India', years:'2015 — 2017' },
 { degree:'Bachelor of Computer Applications', institution:"St Mary’s College", place:'Sulthan Bathery, India', years:'2012 — 2015' }
];
