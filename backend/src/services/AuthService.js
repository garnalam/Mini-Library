import crypto from 'crypto'
import { runQuery, withTransaction } from '../lib/db.js'
import { HttpError } from '../lib/errors.js'
import { UsersRepository } from './UsersRepository.js'

const hashPassword = (plain) => crypto.createHash('sha256').update(plain).digest('hex')

export class AuthService {
  constructor() {
    this.usersRepository = new UsersRepository()
  }

  async register(payload) {
    const email = payload.email?.trim().toLowerCase()
    const name = payload.name?.trim()
    const password = payload.password

    if (!email || !name || !password) {
      throw new HttpError(400, 'Vui lòng nhập đầy đủ tên, email và mật khẩu.')
    }

    return withTransaction(async (connection) => {
      const existing = await this.usersRepository.findByEmail(email, connection)
      if (existing) {
        throw new HttpError(409, 'Email đã tồn tại, vui lòng chọn email khác.')
      }

      const passwordHash = hashPassword(password)
      const user = await this.usersRepository.create(
        { name, email, passwordHash, role: 'member' },
        connection,
      )

      await runQuery(
        connection,
        `INSERT INTO user_logs (user_id, action, details, ip_address)
         VALUES (?, 'REGISTER', ?, ?)`,
        [user.id, JSON.stringify({ status: 'success' }), payload.ip ?? null],
      )

      return { user }
    })
  }

  async login(payload) {
    const email = payload.email?.trim().toLowerCase()
    const password = payload.password

    if (!email || !password) {
      throw new HttpError(400, 'Vui lòng nhập đầy đủ email và mật khẩu.')
    }

    const user = await this.usersRepository.findByEmail(email)
    if (!user) {
      throw new HttpError(401, 'Thông tin đăng nhập không chính xác.')
    }

    const passwordHash = hashPassword(password)
    if (passwordHash !== user.passwordHash) {
      throw new HttpError(401, 'Thông tin đăng nhập không chính xác.')
    }

    await runQuery(
      null,
      `INSERT INTO user_logs (user_id, action, details, ip_address)
       VALUES (?, 'LOGIN', ?, ?)`,
      [user.id, JSON.stringify({ status: 'success' }), payload.ip ?? null],
    )

    return { user }
  }
}
