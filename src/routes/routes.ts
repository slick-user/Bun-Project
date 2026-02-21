// map the URL to the Controller

import express from 'express'
import * as controller from '../controllers/controller'

const router = express.Router()

router.get('/', controller.home)
router.get('/hello', controller.hello)

export default router
