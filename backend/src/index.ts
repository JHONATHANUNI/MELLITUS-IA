import 'dotenv/config'
import { app } from './app'

const port = Number(process.env.PORT || 4000)
const host = process.env.HOST || '0.0.0.0'
const server = app.listen(port, host, () => {
  console.log(`Backend listening on ${host}:${port}`)
})

server.on('error', (error) => {
  console.error('Backend failed to start:', error.message)
  process.exitCode = 1
})

const shutdown = () => {
  server.close((error) => {
    if (error) {
      console.error('Backend shutdown failed:', error.message)
      process.exitCode = 1
    }
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
