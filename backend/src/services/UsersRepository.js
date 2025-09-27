import { runQuery, withTransaction } from '../lib/db.js'
import { HttpError } from '../lib/errors.js'

const mapRowToUser = (row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  passwordHash: row.password_hash,
  role: row.is_admin ? 'admin' : 'member',
  createdAt: row.created_at,
  updatedAt: row.updated_at,
})

export class UsersRepository {
  async list(connection = null) {
    const rows = await runQuery(
      connection,
      `SELECT id, name, email, password_hash, is_admin, created_at, updated_at
       FROM users
       ORDER BY created_at DESC`,
    )
    return rows.map(mapRowToUser)
  }

  async findById(id, connection = null) {
    const rows = await runQuery(
      connection,
      `SELECT id, name, email, password_hash, is_admin, created_at, updated_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [id],
    )
    if (rows.length === 0) return null
    return mapRowToUser(rows[0])
  }

  async findByEmail(email, connection = null) {
    const rows = await runQuery(
      connection,
      `SELECT id, name, email, password_hash, is_admin, created_at, updated_at
       FROM users
       WHERE LOWER(email) = LOWER(?)
       LIMIT 1`,
      [email],
    )
    if (rows.length === 0) return null
    return mapRowToUser(rows[0])
  }

  async create(payload, connection) {
    const result = await runQuery(
      connection,
      `INSERT INTO users (name, email, password_hash, is_admin)
       VALUES (?, ?, ?, ?)`,
      [payload.name, payload.email, payload.passwordHash, payload.role === 'admin' ? 1 : 0],
    )
    return this.findById(result.insertId, connection)
  }

  async update(payload) {
    const { id, name, email, role } = payload
    if (!id) {
      throw new HttpError(400, 'Thiếu mã người dùng.')
    }

    return withTransaction(async (connection) => {
      const target = await this.findById(id, connection)
      if (!target) {
        throw new HttpError(404, 'Người dùng không tồn tại.')
      }

      const nextEmail = email?.trim().toLowerCase() ?? target.email
      if (nextEmail !== target.email.toLowerCase()) {
        const dup = await this.findByEmail(nextEmail, connection)
        if (dup && dup.id !== target.id) {
          throw new HttpError(409, 'Email đã tồn tại, vui lòng chọn email khác.')
        }
      }

      const nextRole = role ?? target.role
      const isAdmin = nextRole === 'admin'

      await runQuery(
        connection,
        `UPDATE users
            SET name = ?,
                email = ?,
                is_admin = ?,
                updated_at = CURRENT_TIMESTAMP
          WHERE id = ?`,
        [name?.trim() || target.name, nextEmail, isAdmin ? 1 : 0, target.id],
      )

      const users = await this.list(connection)
      if (users.filter((user) => user.role === 'admin').length === 0) {
        throw new HttpError(400, 'Cần ít nhất một tài khoản admin trong hệ thống.')
      }

      return this.findById(target.id, connection)
    })
  }

  async remove(userId) {
    return withTransaction(async (connection) => {
      const target = await this.findById(userId, connection)
      if (!target) {
        throw new HttpError(404, 'Người dùng không tồn tại.')
      }

      if (target.role === 'admin') {
        const admins = await this.list(connection)
        if (admins.filter((user) => user.role === 'admin').length <= 1) {
          throw new HttpError(400, 'Không thể xóa tài khoản admin cuối cùng.')
        }
      }

      await runQuery(connection, `DELETE FROM users WHERE id = ?`, [userId])
      return true
    })
  }
}
