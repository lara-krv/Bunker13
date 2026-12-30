import type { Stock } from './model.ts'

export function estimate({ food, water }: Stock, count: number) {
  if (count === 0) return null
  const meals = Math.floor(food / count)
  const drinks = Math.floor(water / (2 * count))
  return { meals, drinks, days: Math.min(meals, drinks) }
}
