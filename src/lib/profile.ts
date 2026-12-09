// Profil affiché selon l'adresse : /dev (Bachelor développeur), /reseau (Technicien systèmes, réseaux et sécurité),
// sinon version neutre. Un seul site, trois liens à envoyer selon l'offre d'alternance.
// Les textes propres à un profil sont dans i18n/*.json → profiles.<profil>.<même clé que le texte de base>.

export type Profile = 'neutral' | 'dev' | 'reseau'

function detect(): Profile {
  if (typeof window === 'undefined') return 'neutral'
  const first = window.location.pathname.split('/').filter(Boolean)[0]?.toLowerCase()
  if (first === 'dev') return 'dev'
  if (first === 'reseau' || first === 'réseau') return 'reseau'
  return 'neutral'
}

export const profile: Profile = detect()

// Choisit une valeur selon le profil (repli sur la version neutre)
export function byProfile<T>(values: { neutral: T } & Partial<Record<Profile, T>>): T {
  return values[profile] ?? values.neutral
}
