import { DatabaseSync } from 'node:sqlite'

export const db = new DatabaseSync('bunker.sqlite', { timeout: 5000 })
db.exec(`
  CREATE TABLE IF NOT EXISTS stock (
    id INTEGER PRIMARY KEY, food INTEGER, water INTEGER
  );
  INSERT OR IGNORE INTO stock VALUES (1, 24, 72);
  CREATE TABLE IF NOT EXISTS people (
    id INTEGER PRIMARY KEY, name TEXT, status TEXT
  );
`)

db.exec(`
  INSERT OR IGNORE INTO people VALUES
    (1, 'Mira Wolf', 'Healthy'), (2, 'Elias Kern', 'Resting'),
    (3, 'Aylin Kaya', 'Healthy'), (4, 'Jonas Lang', 'Healthy'),
    (5, 'Amir Huber', 'Injured'), (6, 'Lina Hofer', 'Healthy'),
    (7, 'Ines Adam', 'Resting'), (8, 'Theo Weiss', 'Healthy'),
    (9, 'Nora Haller', 'Healthy'), (10, 'Ari Berger', 'Healthy'),
    (11, 'Ella Novak', 'Injured'), (12, 'Nico Hahn', 'Healthy');
`)

type Person = { id: number, name: string, status: string }
type Stock = { food: number, water: number }

export function read() {
  const roster = db.prepare('SELECT * FROM people ORDER BY id')
  const supplies = db.prepare('SELECT food, water FROM stock WHERE id=1')
  return {
    people: roster.all() as Person[],
    stock: supplies.get() as Stock
  }
}
