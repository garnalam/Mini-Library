import { HttpError, isHttpError } from '../lib/errors.js'

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (isHttpError(err)) {
    res.status(err.status).json({ error: err.message, details: err.details ?? null })
    return
  }

  console.error('Unexpected error:', err)
  res.status(500).json({ error: 'Có lỗi xảy ra, vui lòng thử lại sau.' })
}
