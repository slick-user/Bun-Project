// Was my own version of a Reverse Proxy to forward to the backend express application 

import http from 'http'
import httpProxy from 'http-proxy'

const proxy = httpProxy.createProxyServer()

const server = http.createServer((req, res) => {
  proxy.web(req, res, { target: 'http://localhost:2005' })
})

proxy.on('error', (err, _req, res) => {
  console.error('Proxy Error:', err)
  res.writeHead(500, { 'Content-Type': 'text/plain' })
  res.end('Proxy error occurred')
})

server.listen(8080, () => {
  console.log(`Reverse Proxy Listening on port 8080`)
})

