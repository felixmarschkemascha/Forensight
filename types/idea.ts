export type Department = 'Marketing' | 'Produkt' | 'Sales'

export type CauseOfDeath =
  | 'Keine Ressourcen'
  | 'Kein Marktbedarf'
  | 'Zu hohe Komplexität'
  | 'Rechtliche Risiken'
  | 'Prioritätenwechsel'
  | 'fehlende finanzielle Umsetzbarkeit im aktuellen Budgetrahmen'
  | 'Sonstiges'

export const CAUSE_OF_DEATH_OPTIONS: CauseOfDeath[] = [
  'Keine Ressourcen',
  'Kein Marktbedarf',
  'Zu hohe Komplexität',
  'Rechtliche Risiken',
  'Prioritätenwechsel',
  'fehlende finanzielle Umsetzbarkeit im aktuellen Budgetrahmen',
  'Sonstiges',
]

export type RevivalPotential = 'Niedrig' | 'Mittel' | 'Hoch'

export type IdeaStatus = 'archiviert' | 'reanimiert'

export interface Idea {
  id: string
  name: string
  department: Department
  causeOfDeath: CauseOfDeath
  causeDetails: string
  rejectionDate: string // ISO (yyyy-mm-dd)
  revivalPotential: RevivalPotential
  boardComment: string
  status: IdeaStatus
}
