export class HttpError extends Error {
  constructor(status, message, details = null) {
    super(message)
    this.name = 'HttpError'
    this.status = status
    this.details = details
  }
}

export const isHttpError = (error) => error instanceof HttpError
