const http = require('http')
const { v4: uuid4 } = require('uuid')
const port = process.env.PORT || 3000
const todos = []

function serverListener(request, response) {
  const header = {
    'Access-Control-Allow-Headers':
      'Content-Type, Authorization, Content-Length, X-Requested-With',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'PATCH, POST, GET,OPTIONS,DELETE',
    'Content-Type': 'application/json',
  }
  const url = request.url
  const method = request.method
  const data = {
    status: 'success',
    data: todos,
  }

  if (url === '/' && method === 'GET') {
    response.writeHead(200, header)
    response.write(JSON.stringify(data))
    response.end()
  } else if (method == 'OPTIONS') {
    response.writeHead(200, header)
    response.end()
  } else {
    response.writeHead(404, header)
    response.write(
      JSON.stringify({
        status: 'false',
        message: 'Page Not Found',
      })
    )
    response.end()
  }
}

const server = http.createServer(serverListener)
server.listen(port, () => {
  console.log(`伺服器啟動於 http://127.0.0.1:${port}`)
})
