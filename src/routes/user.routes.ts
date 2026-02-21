import express from 'express'
import * as controller from '../controllers/user.controller'

const router = express.Router()

router.post('/users', controller.createUser)

router.get('/users', controller.getUsers)
router.get('/users/:id', controller.getUserById)

router.put('/users/:id', controller.updateUser)

router.delete('/users/:id', controller.deleteUser)

export default router
