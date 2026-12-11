import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'

const page = await readFile(new URL('./preferences.html', import.meta.url))
const port = Number(process.env.QA_DEMO_PORT ?? 4174)

function respond(response, status, data) {
  response.writeHead(status, { 'content-type': 'application/json' })
  response.end(JSON.stringify(data))
}

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1')
  if (request.method === 'GET' && url.pathname === '/') {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    response.end(page)
    return
  }

  if (request.method !== 'POST' || url.pathname !== '/api/preferences') {
    respond(response, 404, { error: 'Route not found' })
    return
  }

  const fixture = url.searchParams.get('fixture') ?? 'pass'
  const attempt = url.searchParams.get('attempt') ?? '0'
  if (fixture === 'flaky' && attempt === '0') {
    respond(response, 503, { error: 'Preferences temporarily unavailable' })
    return
  }

  let body
  try {
    let source = ''
    for await (const chunk of request) {
      source += chunk
      if (source.length > 1024) {
        respond(response, 413, { error: 'Payload too large' })
        return
      }
    }
    body = JSON.parse(source)
  } catch {
    respond(response, 400, { error: 'Expected valid JSON' })
    return
  }
  if (typeof body?.weeklySummary !== 'boolean') {
    respond(response, 400, { error: 'weeklySummary must be a boolean' })
    return
  }
  respond(response, 200, { weeklySummary: fixture === 'regression' ? false : body.weeklySummary })
}).listen(port, '127.0.0.1', () => {
  process.stdout.write(`Notification preferences at http://127.0.0.1:${port}\n`)
})
