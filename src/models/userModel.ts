// Trying out Buns builtin Sqlite DB
import { Database } from 'bun:sqlite'

export type User = {
  id: number
  name: string
  email: string
  password_hash: string
}

export const db = new Database('users.db')

db.run(`
       CREATE TABLE IF NOT EXISTS users (
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         name TEXT NOT NULL,
         email TEXT NOT NULL,
         password_hash TEXT NOT NULL
       )
       `)

// CRUD Helper functions
export const createUser = (user: Omit<User, 'id'>): User => {
  const stmt = db.prepare(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)"
  )
  const result = stmt.run(user.name, user.email, user.password_hash)

  return { 
    id: Number(result.lastInsertRowid),
    ... user 
  }
}

export const getAllUsers = (): User[] => {
  const stmt = db.prepare(
    "SELECT id, name, email, password_hash FROM users"
  )
  
  return stmt.all() as User[]
}

export const getUserById = (id: number): User | undefined => {
  const stmt = db.prepare(
"SELECT id, name, email, password_hash FROM users WHERE id = ?"
  )

  return stmt.get(id) as User | undefined
}

export const updateUserById = (
  id: number,
  data: Partial<Omit<User, "id">>
): User | null => {

  const user = getUserById(id)
  if (!user) return null

  const updated = { ...user, ...data }

  db.prepare(
    "UPDATE users SET name = ?, email = ?, password_hash = ? WHERE id = ?"
  ).run(
    updated.name,
    updated.email,
    updated.password_hash,
    id
  )

  return updated
}

export const deleteUserById = (id: number): User | null => {
  const user = getUserById(id)
  if (!user) return null

  db.prepare("DELETE FROM users WHERE id = ?").run(id)
  return user
}

