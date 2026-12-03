const assert = require('node:assert/strict')
const { once } = require('node:events')
const test = require('node:test')
const { app } = require('../dist/app.js')

test('GET /health responds with service status', async (context) => {
  const server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')

  context.after(
    () =>
      new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()))
      }),
  )

  const address = server.address()
  assert.ok(address && typeof address !== 'string')

  const response = await fetch(`http://127.0.0.1:${address.port}/health`)
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { status: 'ok' })
})