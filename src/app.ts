import express from 'express'
import compression from 'compression'
import path from 'path'

import middleware from './middlewares/middleware'

import router from './routes/routes'
import userRoutes from './routes/user.routes'

const app = express()

app.use(compression())  // Considered a best pracice to use compression to decrease size of response body
app.use(express.json()) // used for req.body to return JSON

// Allows for fetching Static Files from public directory
app.use('/static',
        middleware,
        express.static(path.join(__dirname, 'public'))
)

app.use('/', router)
app.use('/hello', router)

app.use('/api', userRoutes)  // api endpoint will then be used to access userRoutes

export default app

// Can we use this application to be dynamic enough to work like a real time chat application? Have it work like a form that displays the information, but then we would need to ensure that people can't spam and stuff

