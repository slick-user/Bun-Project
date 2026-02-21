import type { Request, Response } from "express"
import * as UserDB from '../models/userModel'

export interface CreateUserBody {
  name: string
  email: string
  password: string
}

export interface UpdateUserBody {
  name?: string
  email?: string
  password?: string
}

export const createUser = async (req: Request<{}, {}, CreateUserBody>, res: Response) => {
  const { name, email, password } = req.body as CreateUserBody

  if (!name || !email || !password) {
    return res.status(400).json({ error: "Missing Fields" })
  }

  const password_hash = await Bun.password.hash(password)
  const user = UserDB.createUser({ name, email, password_hash })

  return res.status(201).json(user)
}

export const getUsers = (_req: Request, res: Response) => {
  const users = UserDB.getAllUsers()
  return res.json(users)
}

export const getUserById = (req: Request<{ id: string }>, res: Response) => {
  const id = Number(req.params.id)
  const user = UserDB.getUserById(id)

  if (!user) 
    return res.status(404).json({ error: "User not found" })

  return res.json(user)
}

export const updateUser = async (req: Request<{ id: string }, {}, UpdateUserBody>, res: Response) => {
  const id = Number(req.params.id)
  const { password, ...rest } = req.body

  const data: Partial<Omit<UserDB.User, "id">> = { ...rest }

  if (password) {
    data.password_hash = await Bun.password.hash(password)
  }

  const user = UserDB.updateUserById(id, data)
  if (!user) return res.status(404).json({ error: "User not found" })

  return res.json(user)
}

export const deleteUser = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const user = UserDB.deleteUserById(id)
  if (!user) return res.status(404).json({ error: "User not found" })
  return res.json(user)
}
