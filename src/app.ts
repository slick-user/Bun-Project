// Was my own version of a Reverse Shell to forward to the backend express application 

const http = require('http')
const httpProxy = require('http-proxy')     // Reverse Proxy

const proxy = httpProxy.createProxyServer()

const server = http.createServer((req, res) => {
  proxy.web(req, res, { target: 'http://localhost:2005' })
})

proxy.on('error', (err, req, res) => {
  console.error('Proxy Error:', err)
  res.writeHead(500, { 'Content-Type': 'text/plain' })
  res.end('Proxy error occurred')
})

server.listen(8080, () => {
  console.log(`Reverse Proxy Listening on port 80`)
})

