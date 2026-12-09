// Coordonnées affichées dans la section Contact (et le CV). Le CV proposé dépend du profil (/dev, /reseau ou neutre).
import { byProfile } from '../lib/profile'

const cvFiles = byProfile({
  neutral: { cv: '/cv/CV_Amir_Chouchane.pdf', cvPreview: '/cv/cv-preview.webp', cvFull: '/cv/cv-full.webp' },
  dev: { cv: '/cv/CV_Amir_Chouchane_Dev.pdf', cvPreview: '/cv/cv-dev-preview.webp', cvFull: '/cv/cv-dev-full.webp' },
  reseau: { cv: '/cv/CV_Amir_Chouchane_Reseau.pdf', cvPreview: '/cv/cv-reseau-preview.webp', cvFull: '/cv/cv-reseau-full.webp' },
})

export const contact = {
  email: 'am.ch951@gmail.com',
  phone: '07 69 69 26 18',
  phoneHref: 'tel:+33769692618',
  linkedin: 'https://www.linkedin.com/in/amir-chouchane',
  github: 'https://github.com/Reiner916',
  ...cvFiles,
}
