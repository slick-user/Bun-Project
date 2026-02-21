const express = require('express')
const path = require('path')
const compression = require('compression')  // Compression

const app = express()
const PORT = 2005

app.use(compression())  // Considered a best pracice to use compression to decrease size of response body

// Allows for fetching Static Files from public directory
app.use('/static', (req, res, next) => {
  console.log(`Fetching ${req.url} from public directory`)
  next()  // So that after logging it actually fetches the image from our directory otherwise it might return without doing the task
}, express.static(path.join(__dirname, 'public')))

/* Here we have async in case we have to await some data that is fetched for this route, in this case there is none, 
* there is no use for async */
app.get('/', async (req, res) => {
  res.send('Hello World! Trying to use only Express')
})

app.get('/hello', async (req, res) => {
  res.send('these are things you have done before but we try them again')
})

app.listen(PORT, () => {
  console.log(`Listening on port: ${PORT}`)
})

// Can we use this application to be dynamic enough to work like a real time chat application? Have it work like a form that displays the information, but then we would need to ensure that people can't spam and stuff
