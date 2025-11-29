const http = require('http')
const { v4: uuid4 } = require('uuid')
const errorHandler = require('./libs/errorHandler')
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
  let body = ''
  request.on('data', (chunk) => {
    body += chunk
  })

  if (url === '/todos' && method === 'GET') {
    response.writeHead(200, header)
    response.write(
      JSON.stringify({
        status: 'success',
        data: todos,
      })
    )
    response.end()
  } else if (url === '/todos' && method === 'POST') {
    request.on('end', () => {
      try {
        const title = JSON.parse(body).title
        if (title !== undefined) {
          const todo = {
            id: uuid4(),
            title,
          }
          todos.push(todo)
          response.writeHead(200, header)
          response.write(
            JSON.stringify({
              status: 'success',
              data: todos,
            })
          )
          response.end()
        } else {
          errorHandler(response, header)
        }
      } catch (error) {
        errorHandler(response, header)
      }
    })
  } else if (url.startsWith('/todos/') && method === 'PATCH') {
    request.on('end', () => {
      try {
        const title = JSON.parse(body).title
        const id = url.split('/').pop()
        const index = todos.findIndex((el) => el.id === id)
        if (index !== -1 && title !== undefined) {
          todos[index].title = title
          response.writeHead(200, header)
          response.write(
            JSON.stringify({
              status: 'success',
              data: todos,
            })
          )
          response.end()
        } else {
          errorHandler(response, header)
        }
      } catch (error) {
        errorHandler(response, header)
      }
    })
  } else if (url.startsWith('/todos/') && method == 'DELETE') {
    const id = url.split('/').pop()
    const index = todos.findIndex((el) => el.id === id)
    if (index !== -1) {
      todos.splice(index, 1)
      response.writeHead(200, header)
      response.write(
        JSON.stringify({
          status: 'success',
          data: todos,
        })
      )
    } else {
      errorHandler(response, header)
    }
    response.end()
  } else if (url === '/todos' && method == 'DELETE') {
    todos.length = 0
    response.writeHead(200, header)
    response.write(
      JSON.stringify({
        status: 'success',
        data: todos,
      })
    )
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
