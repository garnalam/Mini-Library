import { Router } from 'express'
import { AuthService } from '../services/AuthService.js'

export const createAuthRouter = () => {
  const router = Router()
  const auth = new AuthService()

  router.post('/register', async (req, res, next) => {
    try {
      const { user } = await auth.register(req.body)
      res.status(201).json({ user })
    } catch (error) {
      next(error)
    }
  })

  router.post('/login', async (req, res, next) => {
    try {
      const { user } = await auth.login(req.body)
      res.json({ user })
    } catch (error) {
      next(error)
    }
  })

  return router
}
