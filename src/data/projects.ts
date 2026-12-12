// Projets (textes dans i18n/*.json → projects.items.<clé>).
// Pour ajouter un projet : une entrée ici + ses textes dans fr.json / en.json.
// shots : captures dans /public/projects. night = capture principale, day = même page en mode jour
// (révélée par un balayage au scroll), extra = capture flottante en superposition.
// Sans capture, la maquette animée correspondant à `visual` est affichée.
// L'ordre et le « projet phare » changent selon le profil (/dev, /reseau ou neutre) : voir projectOrder.

import { byProfile } from '../lib/profile'

export type Project = {
  key: string
  featured?: boolean
  stack: string[]
  visual: 'browser' | 'terminal' | 'vision'
  shots?: { night: string; day?: string; extra?: string }
  demo?: string
  github?: string
}

const allProjects: Record<string, Omit<Project, 'key' | 'featured'>> = {
  directory: {
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    visual: 'browser',
    shots: { night: '/projects/annuaire-home.webp', day: '/projects/annuaire-home-light.webp', extra: '/projects/annuaire-offre.webp' },
    github: 'https://github.com/Reiner916/codes-parrainage',
  },
  toolbox: {
    stack: ['PowerShell', 'Batch (.bat)', 'Windows', 'API NVIDIA'],
    visual: 'terminal',
    github: 'https://github.com/Reiner916/windows-maintenance-toolbox',
  },
  bot7ds: {
    stack: ['Python', 'YOLO11 · ONNX', 'OpenCV', 'API Win32'],
    visual: 'vision',
    github: 'https://github.com/Reiner916/7ds-grand-cross-story-bot',
  },
  portfolio: {
    stack: ['React 19', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS', 'Vite'],
    visual: 'browser',
    shots: { night: '/og.png' },
    demo: 'https://amir-chouchane.vercel.app',
    github: 'https://github.com/Reiner916/portfolio',
  },
}

// Le premier projet de chaque liste est le « projet phare »
const projectOrder = byProfile({
  neutral: ['directory', 'toolbox', 'bot7ds', 'portfolio'],
  dev: ['bot7ds', 'directory', 'portfolio', 'toolbox'],
  reseau: ['toolbox', 'bot7ds', 'directory'],
})

export const projects: Project[] = projectOrder.map((key, i) => ({ key, featured: i === 0, ...allProjects[key] }))

// Étapes vues par le bot 7DS (images tirées du GIF de démo, légendes dans projects.items.bot7ds.steps)
export const botSteps = Array.from({ length: 7 }, (_, i) => `/projects/bot7ds/step-${i + 1}.webp`)

// Ce qu'affiche le terminal de la boîte à outils : le déroulé réel du script de mise à jour du pilote NVIDIA
export const toolboxTerminal = {
  file: 'ADMIN - Entretien (pilote NVIDIA + nettoyage).bat',
  lines: [
    { text: 'Relance automatique en administrateur… OK', tone: 'command' },
    { text: 'Carte            : NVIDIA GeForce RTX 3060', tone: 'prompt' },
    { text: 'Pilote installé  : 621.24', tone: 'prompt' },
    { text: 'Dernière version : 621.47 (service officiel NVIDIA)', tone: 'prompt' },
    { text: 'Téléchargement… signature NVIDIA vérifiée : valide', tone: 'command' },
    { text: 'Installation silencieuse (-s -noreboot)… raccourci bureau retiré', tone: 'command' },
    { text: '>>> Pilote 621.47 installé. Redémarre le PC pour finir.', tone: 'success' },
    { text: '[1/8] Temp · [2/8] Windows\\Temp · [3/8] Windows Update…', tone: 'command' },
    { text: 'Terminé ! Espace libre avant / après affiché', tone: 'success' },
  ],
} as const
