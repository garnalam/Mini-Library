import PropTypes from 'prop-types'

const BookCard = ({ book, onRequestLoan, isAdmin, onEdit, onDelete }) => {
  const imageAlt = `Bìa sách ${book.title}`
  return (
    <article
      className="book-card"
      style={{ background: book.coverColor, '--book-accent': book.coverColor }}
    >
      <div className="book-visual" aria-hidden={book.coverImage ? 'false' : 'true'}>
        {book.coverImage ? (
          <>
            <img src={book.coverImage} alt={imageAlt} loading="lazy" />
            <span className="book-visual-gloss" aria-hidden="true" />
          </>
        ) : (
          <div className="book-placeholder" />
        )}
      </div>
      <div className="book-meta">
        <span className="book-category">{book.category}</span>
        <h3>{book.title}</h3>
        <p>{book.description}</p>
      </div>
      <div className="book-footer">
        <span className="book-author">{book.author}</span>
        <div className="book-actions">
          <span className={`stock ${book.stock > 0 ? 'available' : 'empty'}`}>
            {book.stock > 0 ? `${book.stock} bản` : 'Hết sách'}
          </span>
          {isAdmin ? (
            <div className="admin-actions">
              <button type="button" className="button ghost small" onClick={() => onEdit(book)}>
                Sửa
              </button>
              <button
                type="button"
                className="button outline small"
                onClick={() => onDelete(book.id)}
              >
                Xóa
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="button solid small"
              onClick={() => onRequestLoan(book.id)}
              disabled={book.stock === 0}
            >
              Mượn sách
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

BookCard.propTypes = {
  book: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    category: PropTypes.string,
    description: PropTypes.string,
    stock: PropTypes.number.isRequired,
    coverColor: PropTypes.string,
    coverImage: PropTypes.string,
  }).isRequired,
  onRequestLoan: PropTypes.func,
  isAdmin: PropTypes.bool,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
}

BookCard.defaultProps = {
  onRequestLoan: () => {},
  isAdmin: false,
  onEdit: () => {},
  onDelete: () => {},
}

export const BooksGrid = ({ books, onRequestLoan, isAdmin, onEditBook, onDeleteBook }) => {
  if (books.length === 0) {
    return <div className="empty-state">Danh mục sách đang trống. Hãy thêm đầu sách đầu tiên!</div>
  }

  return (
    <div className="books-grid" id="thu-vien">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onRequestLoan={onRequestLoan}
          isAdmin={isAdmin}
          onEdit={onEditBook}
          onDelete={onDeleteBook}
        />
      ))}
    </div>
  )
}

BooksGrid.propTypes = {
  books: PropTypes.arrayOf(BookCard.propTypes.book).isRequired,
  onRequestLoan: PropTypes.func,
  isAdmin: PropTypes.bool,
  onEditBook: PropTypes.func,
  onDeleteBook: PropTypes.func,
}

BooksGrid.defaultProps = {
  onRequestLoan: () => {},
  isAdmin: false,
  onEditBook: () => {},
  onDeleteBook: () => {},
}
