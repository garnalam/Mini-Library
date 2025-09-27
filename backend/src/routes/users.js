import { Router } from 'express'
import { UsersRepository } from '../services/UsersRepository.js'

export const createUsersRouter = () => {
  const router = Router()
  const repo = new UsersRepository()

  router.get('/', async (req, res, next) => {
    try {
      const users = await repo.list()
      res.json({ users })
    } catch (error) {
      next(error)
    }
  })

  router.post('/update', async (req, res, next) => {
    try {
      const user = await repo.update(req.body)
      res.json({ user })
    } catch (error) {
      next(error)
    }
  })

  router.post('/delete', async (req, res, next) => {
    try {
      await repo.remove(req.body.id)
      res.status(204).send()
    } catch (error) {
      next(error)
    }
  })

  return router
}
