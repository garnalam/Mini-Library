import PropTypes from 'prop-types'

export const LayoutShell = ({
  user,
  isAdmin,
  onLogin,
  onRegister,
  onLogout,
  onAddBook,
  children,
  viewMode,
}) => {
  const isGuest = viewMode === 'guest'

  return (
    <div className="app-shell">
      <div className="background-blur" aria-hidden="true">
        <div className="gradient gradient-1" />
        <div className="gradient gradient-2" />
        <div className="gradient gradient-3" />
      </div>
      <header className={`app-header ${viewMode}`}>
        <div className="header-main">
          <div className="brand" aria-label="Mini Library logo">
            <span className="brand-icon">📚</span>
            <div className="brand-copy">
              <span className="brand-title">Mini Library</span>
              <span className="brand-tagline">Hệ thống thư viện trực tuyến</span>
            </div>
          </div>
          {isGuest ? (
            <nav className="header-nav" aria-label="Định hướng trang">
              <a href="#gioi-thieu">Giới thiệu</a>
              <a href="#tinh-nang">Thống kê</a>
              <a href="#thu-vien">Danh mục sách</a>
            </nav>
          ) : (
            <div className="session-summary" aria-label="Ngữ cảnh phiên hiện tại">
              <span className="session-eyebrow">
                {isAdmin ? 'Chế độ quản trị' : 'Chế độ bạn đọc'}
              </span>
              <p>
                {isAdmin
                  ? 'Theo dõi kho sách, duyệt yêu cầu mượn và đồng bộ dữ liệu tức thời.'
                  : 'Khám phá kho sách, gửi yêu cầu mượn và quản lý lịch sử trả sách.'}
              </p>
            </div>
          )}
          <div className="nav-actions" aria-label="Hành động người dùng">
            {user ? (
              <>
                <span className={`user-chip ${isAdmin ? 'admin' : 'member'}`}>
                  <span className="chip-name">{user.name}</span>
                  <span className="chip-role">{isAdmin ? 'Admin' : 'Bạn đọc'}</span>
                </span>
                {isAdmin && (
                  <button type="button" className="button ghost" onClick={onAddBook}>
                    Thêm sách mới
                  </button>
                )}
                <button type="button" className="button outline" onClick={onLogout}>
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <button type="button" className="button ghost" onClick={onRegister}>
                  Đăng ký
                </button>
                <button type="button" className="button solid" onClick={onLogin}>
                  Đăng nhập
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="app-footer">
        <p>
          © {new Date().getFullYear()} Mini Library – By Garnalam.
        </p>
      </footer>
    </div>
  )
}

LayoutShell.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    role: PropTypes.string,
  }),
  isAdmin: PropTypes.bool,
  onLogin: PropTypes.func.isRequired,
  onRegister: PropTypes.func.isRequired,
  onLogout: PropTypes.func.isRequired,
  onAddBook: PropTypes.func,
  viewMode: PropTypes.oneOf(['guest', 'member', 'admin']),
  children: PropTypes.node.isRequired,
}

LayoutShell.defaultProps = {
  user: null,
  isAdmin: false,
  onAddBook: () => {},
  viewMode: 'guest',
}
