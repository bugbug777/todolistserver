function errorHandler(response, header, statusCode=400) {
  response.writeHead(statusCode, header)
  response.write(
    JSON.stringify({
      status: 'false',
      message: '資料格式錯誤或者欄位未填寫',
    })
  )
  response.end()
}

module.exports = errorHandler