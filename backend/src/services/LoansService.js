import { runQuery, withTransaction } from '../lib/db.js'
import { HttpError } from '../lib/errors.js'

const mapRowToLoan = (row) => ({
  id: row.id,
  userId: row.user_id,
  bookId: row.book_id,
  status: row.status,
  borrowedAt: row.borrowed_at,
  returnedAt: row.returned_at,
})

export class LoansService {
  async list(connection = null) {
    const rows = await runQuery(
      connection,
      `SELECT id, user_id, book_id, status, borrowed_at, returned_at
       FROM loans
       ORDER BY borrowed_at DESC`,
    )
    return rows.map(mapRowToLoan)
  }

  async create(payload) {
    const { userId, bookId } = payload
    if (!userId || !bookId) {
      throw new HttpError(400, 'Thiếu thông tin người dùng hoặc sách.')
    }

    return withTransaction(async (connection) => {
      const bookRows = await runQuery(connection, `SELECT id, stock FROM books WHERE id = ? LIMIT 1`, [
        bookId,
      ])
      if (bookRows.length === 0 || bookRows[0].stock < 1) {
        throw new HttpError(400, 'Sách hiện không còn bản để mượn.')
      }

      const insertResult = await runQuery(
        connection,
        `INSERT INTO loans (user_id, book_id, status, borrowed_at)
         VALUES (?, ?, 'borrowed', CURRENT_TIMESTAMP)`,
        [userId, bookId],
      )

      await runQuery(connection, `UPDATE books SET stock = stock - 1 WHERE id = ?`, [bookId])
      await runQuery(
        connection,
        `INSERT INTO user_logs (user_id, action, details, ip_address)
         VALUES (?, 'REQUEST_LOAN', ?, ?)`,
        [userId, JSON.stringify({ bookId }), payload.ip ?? null],
      )

      const loanRows = await runQuery(
        connection,
        `SELECT id, user_id, book_id, status, borrowed_at, returned_at
         FROM loans
         WHERE id = ?
         LIMIT 1`,
        [insertResult.insertId],
      )

      return {
        loan: mapRowToLoan(loanRows[0]),
      }
    })
  }

  async returnLoan(loanId) {
    if (!loanId) {
      throw new HttpError(400, 'Thiếu mã giao dịch mượn.')
    }

    return withTransaction(async (connection) => {
      const loans = await runQuery(
        connection,
        `SELECT id, user_id, book_id, status FROM loans WHERE id = ? LIMIT 1`,
        [loanId],
      )
      if (loans.length === 0) {
        throw new HttpError(404, 'Giao dịch mượn không tồn tại.')
      }

      const loan = loans[0]
      if (loan.status === 'returned') {
        throw new HttpError(400, 'Giao dịch mượn đã được trả.')
      }

      await runQuery(
        connection,
        `UPDATE loans SET status = 'returned', returned_at = CURRENT_TIMESTAMP WHERE id = ?`,
        [loanId],
      )
      await runQuery(connection, `UPDATE books SET stock = stock + 1 WHERE id = ?`, [loan.book_id])

      await runQuery(
        connection,
        `INSERT INTO user_logs (user_id, action, details, ip_address)
         VALUES (?, 'RETURN_LOAN', ?, ?)`,
        [loan.user_id, JSON.stringify({ loanId }), null],
      )

      return this.list(connection)
    })
  }
}
