import { Language } from './translations'

export type CompetenceKey = 1 | 2 | 3 | 4 | 5 | 6

const competencyEntriesFR: Record<CompetenceKey, string> = {
  1: 'Réaliser un développement d’application',
  2: 'Optimiser des solutions informatiques',
  3: 'Administrer des systèmes informatiques communicants complexes',
  4: 'Gérer des données de l’information',
  5: 'Conduire un projet Système d’Information',
  6: 'Se projeter dans un environnement professionnel',
}

const competencyEntriesEN: Record<CompetenceKey, string> = {
  1: 'Develop application solutions',
  2: 'Optimize IT solutions',
  3: 'Administer complex communicating IT systems',
  4: 'Manage information data',
  5: 'Lead Information System projects',
  6: 'Navigate professional environments',
}

export function getCompetencies(lang: Language): Map<CompetenceKey, string> {
  const entries = lang === 'en' ? competencyEntriesEN : competencyEntriesFR
  return new Map<CompetenceKey, string>(Object.entries(entries).map(([key, value]) => [+key as CompetenceKey, value]))
}
