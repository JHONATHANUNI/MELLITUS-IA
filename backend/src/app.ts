import cors from 'cors'
import express from 'express'
import routes from './routes'

const developmentOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173']
const configuredOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)
const allowedOrigins = configuredOrigins.length
  ? configuredOrigins
  : process.env.NODE_ENV === 'production'
    ? []
    : developmentOrigins

export const app = express()

app.disable('x-powered-by')
app.use(
  cors({
    origin: (origin, callback) => callback(null, !origin || allowedOrigins.includes(origin)),
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 86400,
  }),
)
app.use(express.json({ limit: '16kb' }))
app.use(routes)