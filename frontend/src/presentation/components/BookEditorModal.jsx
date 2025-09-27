import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

const initialState = {
  title: '',
  author: '',
  category: '',
  description: '',
  stock: 1,
  coverColor: '',
  coverImage: '',
}

const colorPalette = [
  'var(--accent-amber)',
  'var(--accent-teal)',
  'var(--accent-lilac)',
  'var(--accent-rose)',
  'var(--accent-slate)',
]

const getFallbackCover = () => '/assets/books/book-1.svg'

export const BookEditorModal = ({ open, onClose, onSubmit, submitting, book }) => {
  const [form, setForm] = useState(initialState)

  useEffect(() => {
    if (!open) return
    setForm(
      book
        ? {
            title: book.title,
            author: book.author,
            category: book.category ?? '',
            description: book.description ?? '',
            stock: book.stock ?? 1,
            coverColor: book.coverColor ?? colorPalette[0],
            coverImage: book.coverImage ?? getFallbackCover(),
          }
        : { ...initialState, coverColor: colorPalette[0], coverImage: getFallbackCover() },
    )
  }, [book, open])

  const handleChange = (field) => (event) => {
    const value = field === 'stock' ? Number(event.target.value) : event.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({ ...form })
  }

  const previewCoverColor = form.coverColor || colorPalette[0]
  const previewCoverImage = form.coverImage || getFallbackCover()

  if (!open) return null

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card book-modal">
        <button type="button" className="modal-close" onClick={() => onClose()} aria-label="Đóng">
          ✕
        </button>
        <form className="modal-form" onSubmit={handleSubmit}>
          <h2>{book ? 'Cập nhật sách' : 'Thêm sách mới'}</h2>
          <p className="form-subtitle">
            Điền thông tin chi tiết về cuốn sách để người dùng dễ dàng tìm kiếm và mượn sách phù
            hợp.
          </p>
          <label className="form-field">
            <span>Tiêu đề</span>
            <input
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              required
              placeholder="Tên sách"
            />
          </label>
          <label className="form-field">
            <span>Tác giả</span>
            <input
              type="text"
              value={form.author}
              onChange={handleChange('author')}
              required
              placeholder="Tên tác giả"
            />
          </label>
          <label className="form-field">
            <span>Chủ đề</span>
            <input
              type="text"
              value={form.category}
              onChange={handleChange('category')}
              placeholder="Công nghệ, Thiết kế..."
            />
          </label>
          <label className="form-field">
            <span>Mô tả</span>
            <textarea
              value={form.description}
              onChange={handleChange('description')}
              rows={3}
              placeholder="Giới thiệu nội dung chính"
            />
          </label>
          <label className="form-field">
            <span>Số lượng</span>
            <input type="number" min={0} value={form.stock} onChange={handleChange('stock')} />
          </label>
          <fieldset className="form-field color-field">
            <legend>Màu bìa</legend>
            <div className="color-options">
              {colorPalette.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`color-token ${form.coverColor === color ? 'active' : ''}`}
                  style={{ background: color }}
                  onClick={() => setForm((prev) => ({ ...prev, coverColor: color }))}
                />
              ))}
            </div>
          </fieldset>
          <fieldset className="form-field">
            <legend>Ảnh minh họa (URL)</legend>
            <input
              type="url"
              value={form.coverImage}
              onChange={handleChange('coverImage')}
              placeholder="Dán liên kết ảnh bìa (https://...)"
              required
            />
          </fieldset>
          <fieldset className="form-field custom-color-field">
            <legend>Tự pha màu bìa</legend>
            <div className="custom-color-row">
              <input
                type="color"
                aria-label="Chọn màu bìa tùy chỉnh"
                value={form.coverColor.startsWith('#') ? form.coverColor : '#ffffff'}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, coverColor: event.target.value }))
                }
              />
              <span className="custom-color-value">{form.coverColor}</span>
            </div>
            <p className="custom-color-hint">
              Có thể chọn nhanh ở bảng màu phía trên hoặc điều chỉnh mã màu tuỳ ý.
            </p>
          </fieldset>
          <div className="book-preview" aria-label="Xem trước bìa sách">
            <div className="book-preview-card" style={{ background: previewCoverColor }}>
              <div className="book-preview-visual">
                <img src={previewCoverImage} alt="Bìa sách xem trước" />
                <span className="book-preview-gloss" aria-hidden="true" />
              </div>
              <div className="book-preview-meta">
                <span className="book-preview-title">{form.title || 'Tên sách'}</span>
                <span className="book-preview-author">{form.author || 'Tác giả'}</span>
              </div>
            </div>
            <p className="book-preview-hint">Bìa sẽ hiển thị tương tự trong danh mục sách.</p>
          </div>
          <button type="submit" className="button solid full" disabled={submitting}>
            {submitting ? 'Đang lưu…' : book ? 'Lưu thay đổi' : 'Thêm vào danh mục'}
          </button>
        </form>
      </div>
    </div>
  )
}

BookEditorModal.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  onSubmit: PropTypes.func,
  submitting: PropTypes.bool,
  book: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    author: PropTypes.string,
    category: PropTypes.string,
    description: PropTypes.string,
    stock: PropTypes.number,
    coverColor: PropTypes.string,
    coverImage: PropTypes.string,
  }),
}

BookEditorModal.defaultProps = {
  open: false,
  onClose: () => {},
  onSubmit: () => {},
  submitting: false,
  book: null,
}
