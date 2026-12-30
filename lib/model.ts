export const jobs = [
  'Medic',
  'Scout',
  'Engineer',
  'Cook',
  'Guard',
  'Radio',
  'Other',
]
export const states = ['Healthy', 'Injured', 'Resting']
export type Person = { id: number; name: string; job: string; status: string }
export type Stock = { food: number; water: number }
export type Reply = { ok: boolean; message: string }
export type Action = (previous: Reply, form: FormData) => Promise<Reply>
export const capacity = 20
export const limit = 9999
