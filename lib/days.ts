export function days(food: number, water: number, count: number) {
  const meals = Math.floor(food / count)
  const drinks = Math.floor(water / (2 * count))
  return Math.min(meals, drinks)
}
