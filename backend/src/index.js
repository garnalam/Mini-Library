import express from 'express'
import cors from 'cors'

import { config } from './settings.js'
import { ensureSchema } from './lib/db.js'
import { createAuthRouter } from './routes/auth.js'
import { createBooksRouter } from './routes/books.js'
import { createLoansRouter } from './routes/loans.js'
import { createUsersRouter } from './routes/users.js'
import { errorHandler } from './middleware/errorHandler.js'
import { requestsLogger } from './middleware/requestLogger.js'

const app = express()

app.use(cors({ origin: config.frontendOrigin, credentials: true }))
app.use(express.json())
app.use(requestsLogger)

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/auth', createAuthRouter())
app.use('/books', createBooksRouter())
app.use('/loans', createLoansRouter())
app.use('/users', createUsersRouter())

app.use(errorHandler)

const start = async () => {
  await ensureSchema()
  app.listen(config.port, () => {
    console.log(`Library API server listening on port ${config.port}`)
  })
}

start().catch((error) => {
  console.error('Failed to start server', error)
  process.exit(1)
})
