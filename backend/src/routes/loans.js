import { Router } from 'express'
import { LoansService } from '../services/LoansService.js'

export const createLoansRouter = () => {
  const router = Router()
  const loans = new LoansService()

  router.get('/', async (req, res, next) => {
    try {
      const data = await loans.list()
      res.json({ loans: data })
    } catch (error) {
      next(error)
    }
  })

  router.post('/', async (req, res, next) => {
    try {
      const { loan } = await loans.create(req.body)
      res.status(201).json({ loan })
    } catch (error) {
      next(error)
    }
  })

  router.post('/return', async (req, res, next) => {
    try {
      const data = await loans.returnLoan(req.body.loanId)
      res.json({ loans: data })
    } catch (error) {
      next(error)
    }
  })

  return router
}
