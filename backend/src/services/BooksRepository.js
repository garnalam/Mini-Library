import { query } from '../lib/db.js'
import { HttpError } from '../lib/errors.js'

const mapRowToBook = (row) => ({
  id: row.id,
  title: row.title,
  author: row.author,
  category: row.category,
  description: row.description,
  stock: row.stock,
  coverColor: row.cover_color,
  coverImage: row.cover_image_url,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
})

const normalizePayload = (payload) => ({
  id: payload.id,
  title: payload.title?.trim(),
  author: payload.author?.trim(),
  category: payload.category?.trim() ?? null,
  description: payload.description?.trim() ?? null,
  stock: Number.parseInt(payload.stock, 10) || 0,
  coverColor: payload.coverColor?.trim() ?? null,
  coverImage: payload.coverImage?.trim() ?? null,
})

export class BooksRepository {
  async list() {
    const rows = await query(
      `SELECT id, title, author, category, description, stock, cover_color, cover_image_url, created_at, updated_at
       FROM books
       ORDER BY created_at DESC`,
    )
    return rows.map(mapRowToBook)
  }

  async findById(id) {
    const rows = await query(
      `SELECT id, title, author, category, description, stock, cover_color, cover_image_url, created_at, updated_at
       FROM books
       WHERE id = ?
       LIMIT 1`,
      [id],
    )
    if (rows.length === 0) {
      return null
    }
    return mapRowToBook(rows[0])
  }

  async save(payload) {
    const book = normalizePayload(payload)
    if (!book.title || !book.author) {
      throw new HttpError(400, 'Tiêu đề và tác giả là bắt buộc.')
    }

    const now = new Date()
    const baseValues = [
      book.title,
      book.author,
      book.category,
      book.description,
      book.stock,
      book.coverColor,
      book.coverImage,
    ]

    if (!book.id) {
      const result = await query(
        `INSERT INTO books (title, author, category, description, stock, cover_color, cover_image_url, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [...baseValues, now, now],
      )
      return this.findById(result.insertId)
    }

    const existing = await this.findById(book.id)
    if (!existing) {
      throw new HttpError(404, 'Không tìm thấy sách yêu cầu.')
    }

    await query(
      `UPDATE books
         SET title = ?,
             author = ?,
             category = ?,
             description = ?,
             stock = ?,
             cover_color = ?,
             cover_image_url = ?,
             updated_at = ?
       WHERE id = ?`,
      [...baseValues, now, book.id],
    )

    return this.findById(book.id)
  }

  async remove(id) {
    const existing = await this.findById(id)
    if (!existing) {
      throw new HttpError(404, 'Không tìm thấy sách yêu cầu.')
    }
    await query(`DELETE FROM books WHERE id = ?`, [id])
    return true
  }
}
