import { Router } from 'express'
import { BooksRepository } from '../services/BooksRepository.js'

export const createBooksRouter = () => {
  const router = Router()
  const repo = new BooksRepository()

  router.get('/', async (req, res, next) => {
    try {
      const books = await repo.list()
      res.json({ books })
    } catch (error) {
      next(error)
    }
  })

  router.post('/', async (req, res, next) => {
    try {
      const book = await repo.save(req.body)
      res.status(201).json({ book })
    } catch (error) {
      next(error)
    }
  })

  router.put('/:id', async (req, res, next) => {
    try {
      const book = await repo.save({ ...req.body, id: req.params.id })
      res.json({ book })
    } catch (error) {
      next(error)
    }
  })

  router.delete('/:id', async (req, res, next) => {
    try {
      await repo.remove(req.params.id)
      res.status(204).send()
    } catch (error) {
      next(error)
    }
  })

  return router
}
