import PropTypes from 'prop-types'

export const AdminOverview = ({
  user,
  books,
  loans,
  onManageCatalog,
  onOpenDashboard,
  onOpenLoans,
}) => {
  const totalTitles = books.length
  const lowStock = books.filter((book) => (book.stock ?? 0) < 2)
  const pendingLoans = loans.filter((loan) => loan.status === 'borrowed')

  return (
    <section className="admin-overview">
      <div className="admin-hero">
        <div>
          <span className="eyebrow">Bảng tổng quan</span>
          <h2>
            Chào {user?.name ?? 'Admin'},<br />
            cùng điều phối thư viện hiệu quả hôm nay.
          </h2>
          <p>
            Bạn có thể cập nhật danh mục, xử lý yêu cầu mượn trả và làm mới dữ liệu demo chỉ với một
            vài thao tác. Những số liệu quan trọng được tổng hợp ngay bên dưới.
          </p>
        </div>
        <div className="admin-actions">
          <button type="button" className="button solid" onClick={onOpenLoans}>
            Theo dõi mượn trả
          </button>
          <button type="button" className="button ghost" onClick={onOpenDashboard}>
            Quản lý tài khoản
          </button>
          <button type="button" className="button outline" onClick={onManageCatalog}>
            Thêm hoặc chỉnh sửa sách
          </button>
        </div>
      </div>
      <div className="admin-stats">
        <article>
          <span className="stat-label">Đầu sách</span>
          <strong>{totalTitles}</strong>
          <p>Số lượng đầu sách hiện có trong thư viện.</p>
        </article>
        <article>
          <span className="stat-label">Sắp hết</span>
          <strong>{lowStock.length}</strong>
          <p>Đầu sách có dưới 2 bản tồn, cần theo dõi.</p>
        </article>
        <article>
          <span className="stat-label">Đang mượn</span>
          <strong>{pendingLoans.length}</strong>
          <p>Giao dịch cần xác nhận trả trong dashboard.</p>
        </article>
      </div>
    </section>
  )
}

AdminOverview.propTypes = {
  user: PropTypes.shape({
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
    }),
  ).isRequired,
  onManageCatalog: PropTypes.func,
  onOpenDashboard: PropTypes.func,
  onOpenLoans: PropTypes.func,
}

AdminOverview.defaultProps = {
  user: null,
  onManageCatalog: () => {},
  onOpenDashboard: () => {},
  onOpenLoans: () => {},
}
