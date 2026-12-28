import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

const readText = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(root, rel));

const walkFiles = (dir, exts) => {
  const results = [];
  if (!exists(dir)) return results;
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(rel, exts));
    else if (exts.some((e) => entry.name.endsWith(e))) results.push(rel);
  }
  return results;
};

// 1. Check required public assets & PDF header
const resumeRel = 'public/resume/Swaran_Gunda_Resume.pdf';
if (!exists(resumeRel)) {
  errors.push(`Missing resume asset: ${resumeRel}`);
} else {
  const header = fs.readFileSync(path.join(root, resumeRel)).subarray(0, 5).toString('ascii');
  if (header !== '%PDF-') errors.push(`Invalid PDF header in ${resumeRel}: ${header}`);
}
if (!exists('public/swaran-transparent.png')) errors.push('Missing hero portrait: public/swaran-transparent.png');
if (!exists('public/lumovita.jpg')) errors.push('Missing LUMOVITA render: public/lumovita.jpg');
const requiredVisualAssets = [
  'public/images/projects/telemed/telemed-visual.png',
  'public/images/projects/telemed/telemed-visual-1024.webp',
  'public/images/projects/nutrisphere/nutrisphere-visual.jpg',
  'public/images/projects/nutrisphere/nutrisphere-visual-1024.webp',
  'public/images/projects/samvaad/samvaad-visual.jpg',
  'public/images/projects/samvaad/samvaad-visual-1024.webp',
  'public/images/projects/lumovita/lumovita-visual.png',
  'public/images/projects/lumovita/lumovita-visual-1024.webp',
  'public/images/projects/srdc/srdc-visual.png',
  'public/images/projects/srdc/srdc-visual-1024.webp',
];
for (const asset of requiredVisualAssets) {
  if (!exists(asset)) errors.push(`Missing project visual asset: ${asset}`);
}

// 2. Ensure private files are NOT in public/
for (const forbidden of ['swaran-college-id.jpg', 'Swaran_Gunda_Resume.docx']) {
  if (exists(path.posix.join('public', forbidden))) {
    errors.push(`Private/source file exposed in public/: ${forbidden}`);
  }
}

// 3. Scan src/ + index.html + README.md for leaked prompts, stale refs, fake numbers, placeholders
const scanFiles = [...walkFiles('src', ['.ts', '.tsx', '.css']), 'index.html', 'README.md'];
const forbiddenPatterns = [
  { regex: /Deep Navy Architecture/i, label: 'Leaked design label: Deep Navy Architecture' },
  { regex: /Soft Lime & Clean Medical Accents/i, label: 'Leaked design label: Soft Lime & Clean Medical Accents' },
  { regex: /Mandatory Design System/i, label: 'Leaked design system heading' },
  { regex: /Editable section:/i, label: 'Editable placeholder notice' },
  { regex: /Add certification credentials/i, label: 'Placeholder certification text' },
  { regex: /Lorem ipsum/i, label: 'Lorem ipsum text' },
  { regex: /\+91-?X{6,}/i, label: 'Placeholder phone number' },
  { regex: /swarangunda\.dev/i, label: 'Unverified domain swarangunda.dev' },
  { regex: /linkedinPlaceholder/i, label: 'Old linkedinPlaceholder reference' },
  { regex: /telemedicine-microbiome-ai|srdc-ransomware-nlp|samvaad-social-platform|lumovita-wound-healing/i, label: 'Broken 404 GitHub URL' },
  { regex: /Smart India Hackathon|\bSIH\b|sih-participation/i, label: 'Removed SIH reference' },
  { regex: /2022\s*[—–-]\s*2026|3rd\/4th Year/i, label: 'Conflicting education period' },
  { regex: /Award-Winning/i, label: 'Unsupported promotional claim: Award-Winning' },
  { regex: /WCAG AAA/i, label: 'Unsupported claim: WCAG AAA' },
  { regex: /API Roundtrip:\s*24ms|ATTENTION:\s*0\.94|BIO-SYNTHESIS ENGINE|404_LATENT_SPACE_MISSING/i, label: 'Legacy unverified mockup/error text' },
  { regex: /\b[A-Z]{2,6}-D-\d{2}-\d{4,6}\b/, label: 'Public editorial tracking ID' },
  { regex: /Under\s+Review/i, label: 'Unsupported Under Review status label' },
  { regex: /Published researcher|Two published papers|Springer-published author|Peer-reviewed author|02 Publications|02 Accepted Papers|02 Peer-Reviewed Papers/i, label: 'Unsupported publication/peer-review claim' },
  { regex: /\bCelery\b/i, label: 'Unverified Celery claim' },
  { regex: /142\+\s*automated tests/i, label: 'Unverified public test-count claim' },
  { regex: /localhost:|127\.0\.0\.1:5173/i, label: 'Localhost URL inside source content' },
  { regex: /Battery Reserve.*94%|Operating Temp.*34\.2|4\.5 J\/cm|6\.0 J\/cm/i, label: 'Unverified hardcoded LUMOVITA telemetry' },
  { regex: /F\/B 1\.42|Shannon Index:\s*3\.84|68 ms/i, label: 'Unverified hardcoded TeleMed telemetry' },
  { regex: /24 Replies|182 Impressions/i, label: 'Unverified hardcoded SAMVAAD engagement' },
  { regex: /Direct web form endpoint is not configured|Formspree|Web3Forms/i, label: 'Developer-facing contact form message leaked to UI' },
  { regex: /SVH\s*360/i, label: 'Legacy product name SVH 360 (use NutriSphere publicly; SVH Nutrition Centre for inspiration)' },
  { regex: /\bV[123](\.\d+)?\b/, label: 'Development version label (V1/V2/V3) in public source' },
  { regex: /\bPhase\s+[123]\b/i, label: 'Development phase label (Phase 1/2/3) in public source' },
  { regex: /\b(next-generation|latest|old|updated|final)\s+version\b/i, label: 'Development version wording in public source' },
  { regex: /0\.7834|0\.7772|0\.7586|0\.7547|0\.5875|0\.7743|0\.7722/, label: 'Unverified !healthprism / TeleMed-M3 numerical metric' },
  { regex: /LightGBM|15\s+expert|fifteen\s+expert|logistic\s+stacking|l2\s+logistic/i, label: 'Removed unverified !healthprism model claim' },
  { regex: /\bdisassembl|\bopcode/i, label: 'Incorrect RADC disassembly/opcode claim' },
  { regex: /purely virtual project|no physical prototype was developed|exclusively simulation-based|physical prototype never existed/i, label: 'Outdated claim denying LUMOVITA physical prototype' },
];

for (const rel of scanFiles) {
  const content = readText(rel);
  for (const { regex, label } of forbiddenPatterns) {
    // Allow localhost only inside README quick-start docs
    if (rel === 'README.md' && label.startsWith('Localhost')) continue;
    // Allow future editorial status enum union in types definition
    if (rel === 'src/types/portfolio.ts' && label.includes('Under Review')) continue;
    // Allow env var docs inside README only
    if (rel === 'README.md' && label.includes('contact form message')) continue;
    // Allow legacy hash alias map & internal asset folder/type naming where unavoidable
    if (rel === 'src/components/projects/ProjectsSection.tsx' && label.includes('SVH 360')) continue;
    if (regex.test(content)) {
      errors.push(`${rel}: ${label}`);
    }
  }
}

// 4. Parse structural checks on portfolioData.ts
const data = readText('src/data/portfolioData.ts');

// Extract project IDs from `projects: [` up to `manuscripts,`
const projectsBlockMatch = data.match(/projects:\s*\[([\s\S]*?)\n  \],\n\n  manuscripts,/);
if (!projectsBlockMatch) {
  errors.push('Could not locate projects block in src/data/portfolioData.ts');
} else {
  const block = projectsBlockMatch[1];
  const projectIds = [...block.matchAll(/^\s{6}id:\s*'([^']+)'/gm)].map((m) => m[1]);
  const uniqueIds = new Set(projectIds);
  if (projectIds.length === 0) errors.push('No project IDs found in portfolioData.ts');
  if (uniqueIds.size !== projectIds.length) errors.push(`Duplicate project IDs detected: ${projectIds.join(', ')}`);

  // Ensure repo URL != demo URL
  const projectChunks = block.split(/^\s{4}\{\n/gm).slice(1);
  for (const chunk of projectChunks) {
    const id = chunk.match(/id:\s*'([^']+)'/)?.[1] || 'unknown';
    const repo = chunk.match(/repositoryUrl:\s*'([^']+)'/)?.[1];
    const demo = chunk.match(/demoUrl:\s*'([^']+)'/)?.[1];
    if (repo && demo && repo === demo) {
      errors.push(`Project "${id}" uses repositoryUrl as demoUrl (${repo})`);
    }
    if (!chunk.includes('title:')) errors.push(`Project "${id}" missing title`);
    const cardStatus = chunk.match(/cardStatus:\s*'([^']+)'/)?.[1];
    const projStatus = chunk.match(/^\s{6}status:\s*'([^']+)'/m)?.[1];
    const allowedProjStatuses = new Set(['Completed', 'In Development']);
    if (!cardStatus || !allowedProjStatuses.has(cardStatus)) {
      errors.push(`Project "${id}" has invalid cardStatus "${cardStatus}" (expected Completed or In Development)`);
    }
    if (!projStatus || !allowedProjStatuses.has(projStatus)) {
      errors.push(`Project "${id}" has invalid status "${projStatus}" (expected Completed or In Development)`);
    }
  }

  // Validate separated personal skills in src/data/skills.ts (no excluded project-only techs, no grades, valid projectIds)
  const skillsData = readText('src/data/skills.ts');
  const excludedPersonalSkills = [
    'Object-Oriented Programming', 'TypeScript', 'CatBoost', 'XGBoost', 'SHAP', 'TreeSHAP',
    'FAISS', 'Retrieval-Augmented Generation', 'Scikit-learn', 'Hugging Face Transformers',
    'Ensemble Learning', 'Explainable AI', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion',
    'GSAP', 'Three.js', 'WebSockets', 'Socket.IO', 'Sequelize', 'CORS', 'PostgreSQL', 'SQLite',
    'Supabase', 'Row-Level Security', 'Database Indexing', 'Playwright', 'Vitest',
    'Scientific Computing', 'Numerical Simulation', 'Optical Modelling', 'Thermal Modelling',
    'Energy Optimisation', 'Streamlit', 'Database Transactions',
  ];
  const skillNames = [...skillsData.matchAll(/^\s{8}name:\s*'([^']+)'/gm)].map((m) => m[1]);
  if (skillNames.length === 0) errors.push('No personal skills found in src/data/skills.ts');
  for (const sName of skillNames) {
    if (excludedPersonalSkills.some((ex) => ex.toLowerCase() === sName.toLowerCase())) {
      errors.push(`Excluded project-only technology listed in personal skills (src/data/skills.ts): ${sName}`);
    }
  }
  if (/\b(Beginner|Weak|Unknown)\b/.test(skillsData) || /classification:\s*'[ABCD]'/.test(skillsData)) {
    errors.push('Forbidden internal grade or negative label detected in src/data/skills.ts');
  }
  for (const m of skillsData.matchAll(/projectIds:\s*\[([^\]]*)\]/g)) {
    const ids = [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
    for (const pid of ids) {
      if (!uniqueIds.has(pid)) errors.push(`Personal skill references nonexistent projectId "${pid}"`);
    }
  }
}

// 5. Check preview disclosures inside ProjectMockups.tsx
const mockups = readText('src/components/projects/ProjectMockups.tsx');
const badgeCount = (mockups.match(/<IllustrativePreviewBadge/g) || []).length;
if (badgeCount < 5) {
  errors.push(`Expected at least 5 <IllustrativePreviewBadge /> disclosures in ProjectMockups.tsx, found ${badgeCount}`);
}

// 6. Check manuscript statuses in src/data/manuscripts.ts
const msData = readText('src/data/manuscripts.ts');
const msStatuses = [...msData.matchAll(/editorialStatus:\s*'([^']+)'/g)].map((m) => m[1]);
const allowedStatuses = new Set([
  'In Preparation',
  'Submitted',
  'Editor Assigned',
  'With Editor',
  'Under Review',
  'Revision Requested',
  'Accepted',
  'Published',
  'Withdrawn',
]);
if (msStatuses.length !== 2) {
  errors.push(`Expected 2 verified manuscripts in src/data/manuscripts.ts, found ${msStatuses.length}`);
}
for (const st of msStatuses) {
  if (!allowedStatuses.has(st)) errors.push(`Invalid editorial status: ${st}`);
  if (['Under Review', 'Accepted', 'Published'].includes(st)) {
    errors.push(`Unverified editorial progression claimed: ${st}`);
  }
}
if (!msData.includes('TeleMed-M3: Dynamic Imputation-Free Multimodal Learning for Explainable Metabolic Disease Risk Stratification')) {
  errors.push('Exact TeleMed-M3 manuscript title missing');
}
if (!msData.includes('LUMOVITA: A Computational Multiphysics Framework for Adaptive Optical Dosimetry, Predictive Thermal Management, and Energy Optimization of Solar-Powered Multi-Wavelength LED Systems')) {
  errors.push('Exact LUMOVITA manuscript title missing');
}

// 7. Warn about known owner-side PDF phone placeholder (reminder, not blocking build)
warnings.push('Reminder: regenerate public/resume/Swaran_Gunda_Resume.pdf externally if it still contains a placeholder phone number or manuscript ID.');

console.log('=== PORTFOLIO CONTENT VALIDATION ===');
if (warnings.length) {
  for (const w of warnings) console.warn(`WARN: ${w}`);
}
if (errors.length) {
  for (const e of errors) console.error(`FAIL: ${e}`);
  process.exit(1);
}
console.log('PASS: All automated content checks succeeded (0 errors).');
