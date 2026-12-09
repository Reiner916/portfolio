// Compétences (les libellés sont dans i18n/*.json → skills.items.<clé>)
// level : 1 Découverte · 2 Notions · 3 Intermédiaire · 4 Confirmé · 5 Expert
// Niveaux tirés du CV, à ajuster par Amir. Les cartes affichées changent selon le profil (/dev, /reseau ou neutre).

import { byProfile } from '../lib/profile'

export type Skill = { key: string; glyph: string; level: 1 | 2 | 3 | 4 | 5; projects?: number }

const S = {
  windows: { key: 'windows', glyph: 'WIN', level: 4 },
  hardware: { key: 'hardware', glyph: 'HW', level: 4 },
  helpdesk: { key: 'helpdesk', glyph: 'TKT', level: 4 },
  remote: { key: 'remote', glyph: 'RMT', level: 3 },
  office: { key: 'office', glyph: 'M365', level: 5 },
  m365admin: { key: 'm365admin', glyph: 'SP', level: 2 },
  docs: { key: 'docs', glyph: 'DOC', level: 3 },
  nextjs: { key: 'nextjs', glyph: 'NX', level: 2, projects: 2 },
  scripts: { key: 'scripts', glyph: '>_', level: 3, projects: 1 },
  python: { key: 'python', glyph: 'PY', level: 2, projects: 1 },
  vision: { key: 'vision', glyph: 'CV', level: 2, projects: 1 },
  git: { key: 'git', glyph: 'GIT', level: 3, projects: 4 },
  aiDev: { key: 'aiDev', glyph: 'AI', level: 3 },
  htmlcss: { key: 'htmlcss', glyph: '</>', level: 2 },
  sql: { key: 'sql', glyph: 'SQL', level: 2 },
} satisfies Record<string, Skill>

type Group = { key: 'support' | 'dev'; skills: Skill[] }

export const skillGroups: Group[] = byProfile<Group[]>({
  neutral: [
    { key: 'support', skills: [S.windows, S.hardware, S.helpdesk, S.remote, S.office] },
    { key: 'dev', skills: [S.nextjs, S.scripts, S.python, S.git, S.htmlcss, S.sql] },
  ],
  reseau: [
    { key: 'support', skills: [S.windows, S.hardware, S.helpdesk, S.remote, S.office, S.m365admin, S.docs] },
    { key: 'dev', skills: [S.scripts, S.python, S.git, S.nextjs] },
  ],
  dev: [
    { key: 'dev', skills: [S.nextjs, S.htmlcss, S.python, S.vision, S.aiDev, S.git, S.scripts, S.sql] },
    { key: 'support', skills: [S.windows, S.helpdesk, S.office] },
  ],
})

// Défilé des technos (noms propres, non traduits)
export const marqueeTechs = byProfile({
  neutral: [
    'Windows', 'Next.js', 'React', 'TypeScript', 'Python', 'PowerShell', 'HTML', 'CSS', 'Tailwind CSS', 'SQL', 'GitHub', 'Vercel', 'TeamViewer',
    'Microsoft 365', 'Outlook', 'Teams', 'Google Workspace', 'SSD NVMe', 'Tickets',
  ],
  reseau: [
    'Windows', 'Microsoft 365', 'SharePoint', 'OneDrive', 'Outlook', 'Teams', 'PowerShell', 'Batch', 'TCP/IP', 'DNS', 'DHCP', 'Tickets',
    'TeamViewer', 'Parsec', 'SSD NVMe', 'Google Workspace', 'Python', 'GitHub',
  ],
  dev: [
    'Next.js', 'React', 'TypeScript', 'JavaScript', 'Python', 'YOLO', 'OpenCV', 'ONNX', 'Three.js', 'GSAP', 'Tailwind CSS', 'HTML', 'CSS',
    'SQL', 'Git', 'GitHub', 'Vercel', 'Vite', 'Claude Code',
  ],
})
