import type { Person, Stock } from './model.ts'

export type Shelter = { people: Person[], stock: Stock, nextId: number }

export function seed(): Shelter {
  return {
    stock: { food: 24, water: 72 },
    nextId: 13,
    people: [
      { id: 1, name: 'Mira Wolf', job: 'Medic', status: 'Healthy' },
      { id: 2, name: 'Elias Kern', job: 'Scout', status: 'Resting' },
      { id: 3, name: 'Aylin Kaya', job: 'Engineer', status: 'Healthy' },
      { id: 4, name: 'Jonas Lang', job: 'Cook', status: 'Healthy' },
      { id: 5, name: 'Amir Huber', job: 'Guard', status: 'Injured' },
      { id: 6, name: 'Lina Hofer', job: 'Radio', status: 'Healthy' },
      { id: 7, name: 'Ines Adam', job: 'Other', status: 'Resting' },
      { id: 8, name: 'Theo Weiss', job: 'Scout', status: 'Healthy' },
      { id: 9, name: 'Nora Haller', job: 'Medic', status: 'Healthy' },
      { id: 10, name: 'Ari Berger', job: 'Guard', status: 'Healthy' },
      { id: 11, name: 'Ella Novak', job: 'Engineer', status: 'Injured' },
      { id: 12, name: 'Nico Hahn', job: 'Other', status: 'Healthy' },
    ],
  }
}
