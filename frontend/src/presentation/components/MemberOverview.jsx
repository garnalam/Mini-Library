import PropTypes from 'prop-types'

export const MemberOverview = ({ user, books, loans, onExploreCatalog, onViewLoans }) => {
  const totalAvailable = books.reduce((sum, book) => sum + (book.stock ?? 0), 0)
  const userLoans = loans.filter((loan) => loan.borrower?.id === user?.id)
  const activeLoans = userLoans.filter((loan) => loan.status === 'borrowed')

  return (
    <section className="member-overview">
      <div className="member-hero">
        <div>
          <span className="eyebrow">Chào mừng trở lại</span>
          <h2>
            Xin chào {user?.name ?? 'bạn đọc'}!<br />
            Sẵn sàng tiếp tục hành trình đọc sách?
          </h2>
          <p>
            Kho sách trực tuyến đã được cập nhật và đồng bộ. Bạn có thể đăng ký mượn chỉ với một cú
            nhấp chuột và theo dõi trạng thái trả sách của mình ở đây.
          </p>
        </div>
        <div className="member-actions">
          <button type="button" className="button solid" onClick={onExploreCatalog}>
            Xem danh mục sách
          </button>
          <button type="button" className="button ghost" onClick={onViewLoans}>
            Xem lịch sử mượn trả
          </button>
        </div>
      </div>
      <div className="member-stats">
        <article>
          <span className="stat-label">Sách sẵn có</span>
          <strong>{totalAvailable}</strong>
          <p>Tổng số bản sách còn lại trong kho.</p>
        </article>
        <article>
          <span className="stat-label">Đang mượn</span>
          <strong>{activeLoans.length}</strong>
          <p>Những cuốn sách bạn đang giữ.</p>
        </article>
        <article>
          <span className="stat-label">Đã hoàn tất</span>
          <strong>{userLoans.length - activeLoans.length}</strong>
          <p>Giao dịch mượn trả đã hoàn thành.</p>
        </article>
      </div>
    </section>
  )
}

MemberOverview.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
  }),
  books: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      stock: PropTypes.number,
    }),
  ).isRequired,
  loans: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      status: PropTypes.string,
      borrower: PropTypes.shape({ id: PropTypes.string }),
    }),
  ).isRequired,
  onExploreCatalog: PropTypes.func,
  onViewLoans: PropTypes.func,
}

MemberOverview.defaultProps = {
  user: null,
  onExploreCatalog: () => {},
  onViewLoans: () => {},
}
