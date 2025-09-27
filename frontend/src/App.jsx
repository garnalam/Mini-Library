import { useMemo, useState } from 'react'
import './App.css'
import { useLibrary } from './presentation/hooks/useLibrary'
import { LayoutShell } from './presentation/components/LayoutShell'
import { HeroShowcase } from './presentation/components/HeroShowcase'
import { SectionHeader } from './presentation/components/SectionHeader'
import { BooksGrid } from './presentation/components/BooksGrid'
import { AuthModal } from './presentation/components/AuthModal'
import { AdminDashboard } from './presentation/components/AdminDashboard'
import { AdminUserManager } from './presentation/components/AdminUserManager'
import { BookEditorModal } from './presentation/components/BookEditorModal'
import { MemberOverview } from './presentation/components/MemberOverview'
import { AdminOverview } from './presentation/components/AdminOverview'

const MODAL_STATES = {
  none: null,
  login: 'login',
  register: 'register',
  bookCreate: 'bookCreate',
  bookEdit: 'bookEdit',
}

const filterBooks = (books, keyword) => {
  if (!keyword) return books
  return books.filter((book) => {
    const target = `${book.title} ${book.author} ${book.category ?? ''}`.toLowerCase()
    return target.includes(keyword.toLowerCase())
  })
}

function App() {
  const { auth, isAdmin, books, users, loans, status, actions } = useLibrary()
  const viewMode = auth ? (isAdmin ? 'admin' : 'member') : 'guest'
  const [modal, setModal] = useState({ type: MODAL_STATES.none, payload: null })
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('catalog')

  const filteredBooks = useMemo(() => filterBooks(books, search), [books, search])
  const stats = useMemo(() => {
    const totalTitles = books.length
    const totalCopies = books.reduce((sum, book) => sum + (book.stock ?? 0), 0)
    const activeLoans = loans.filter((loan) => loan.status !== 'returned').length
    const categoryMap = books.reduce((map, book) => {
      if (!book.category) return map
      const nextMap = map
      nextMap[book.category] = (nextMap[book.category] ?? 0) + 1
      return nextMap
    }, {})
    const categoryCount = Object.keys(categoryMap).length
    const popularCategories = Object.entries(categoryMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, count]) => ({ name, count }))

    return { totalTitles, totalCopies, activeLoans, categoryCount, popularCategories }
  }, [books, loans])
  const openModal = (type, payload = null) => setModal({ type, payload })
  const closeModal = (nextType = MODAL_STATES.none, keepOpen = false) => {
    setModal((prev) => ({ type: keepOpen ? nextType : MODAL_STATES.none, payload: prev.payload }))
  }

  const handleAuthSubmit = async (formData) => {
    const handler = modal.type === MODAL_STATES.login ? actions.login : actions.register
    await handler(formData)
    closeModal()
  }

  const handleBookSubmit = async (formData) => {
    if (modal.type === MODAL_STATES.bookEdit && modal.payload?.id) {
      await actions.updateBook(modal.payload.id, formData)
    } else {
      await actions.saveBook(formData)
    }
    closeModal()
  }

  const showAuthModal = (type) => openModal(type)
  const showBookModal = (type, book = null) => openModal(type, book)

  const handleExplore = (section) => {
    const targetId = section === 'features' ? 'tinh-nang' : 'thu-vien'
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setActiveTab('catalog')
  }

  return (
    <LayoutShell
      user={auth}
      isAdmin={isAdmin}
      onLogin={() => showAuthModal(MODAL_STATES.login)}
      onRegister={() => showAuthModal(MODAL_STATES.register)}
      onLogout={actions.logout}
      onAddBook={() => showBookModal(MODAL_STATES.bookCreate)}
      viewMode={viewMode}
    >
      <div className="status-stack" role="status" aria-live="polite">
        {status.loading && <div className="toast loading">Đang đồng bộ dữ liệu…</div>}
        {status.error && <div className="toast error">{status.error}</div>}
      </div>
      <div className="content-wrapper">
        {viewMode === 'guest' && <HeroShowcase onExplore={handleExplore} />}

        {viewMode === 'member' && (
          <MemberOverview
            user={auth}
            books={books}
            loans={loans}
            onExploreCatalog={() => setActiveTab('catalog')}
            onViewLoans={() => setActiveTab('loans')}
          />
        )}

        {viewMode === 'admin' && (
          <AdminOverview
            user={auth}
            books={books}
            loans={loans}
            onManageCatalog={() => showBookModal(MODAL_STATES.bookCreate)}
            onOpenDashboard={() => setActiveTab('admin')}
            onOpenLoans={() => setActiveTab('loans')}
          />
        )}

        {viewMode === 'guest' && (
          <section className="feature-highlights" id="tinh-nang">
            <SectionHeader
              eyebrow="Toàn cảnh thư viện"
              title="Số liệu hoạt động cập nhật theo thời gian thực"
              description="Theo dõi nhanh sức khỏe kho sách, trạng thái mượn trả và những thể loại được yêu thích nhất."
            />
            <div className="stats-overview">
              <div className="stat-cards">
                <article className="stat-card">
                  <span className="stat-value">{stats.totalTitles}</span>
                  <p>đầu sách hiện có trong danh mục.</p>
                </article>
                <article className="stat-card">
                  <span className="stat-value">{stats.totalCopies}</span>
                  <p>bản sao đang sẵn sàng cho bạn đọc mượn.</p>
                </article>
                <article className="stat-card">
                  <span className="stat-value highlight">{stats.activeLoans}</span>
                  <p>lượt mượn đang hoạt động và chờ hoàn trả.</p>
                </article>
                <article className="stat-card">
                  <span className="stat-value">{stats.categoryCount}</span>
                  <p>thể loại giúp bạn đọc định vị nhu cầu dễ dàng.</p>
                </article>
              </div>
              <div className="stat-detail">
                <h3>Thể loại phổ biến</h3>
                {stats.popularCategories.length === 0 ? (
                  <p className="stat-hint">Hãy thêm sách để dữ liệu thống kê hiển thị đầy đủ.</p>
                ) : (
                  <ul className="category-list">
                    {stats.popularCategories.map((category) => (
                      <li key={category.name}>
                        <span className="category-tag">{category.name}</span>
                        <span className="category-count">{category.count} đầu sách</span>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="stat-footnote">
                  Dữ liệu được cập nhật ngay khi thêm mới, chỉnh sửa hoặc mượn trả sách.
                </p>
              </div>
            </div>
          </section>
        )}

        <section className="dashboard-tabs">
          <div role="tablist" className="tab-list">
            <button
              type="button"
              role="tab"
              className={`tab ${activeTab === 'catalog' ? 'active' : ''}`}
              onClick={() => setActiveTab('catalog')}
            >
              Danh mục sách
            </button>
            {auth && (
              <button
                type="button"
                role="tab"
                className={`tab ${activeTab === 'loans' ? 'active' : ''}`}
                onClick={() => setActiveTab('loans')}
              >
                Trạng thái mượn trả
              </button>
            )}
            {isAdmin && (
              <button
                type="button"
                role="tab"
                className={`tab ${activeTab === 'admin' ? 'active' : ''}`}
                onClick={() => setActiveTab('admin')}
              >
                Quản lý tài khoản
              </button>
            )}
          </div>
        </section>

        {activeTab === 'catalog' && (
          <section className="catalog-section" id="thu-vien">
            <SectionHeader
              eyebrow="Khám phá kho sách"
              title="Tủ sách đa định dạng cho mọi nhu cầu"
              description="Lọc theo tên, tác giả hoặc thể loại để tìm nhanh đầu sách phù hợp và gửi yêu cầu mượn ngay."
              actions={
                <div className="search-box">
                  <span aria-hidden="true">🔍</span>
                  <input
                    type="search"
                    placeholder="Tìm theo tên sách, tác giả, chủ đề..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    aria-label="Tìm kiếm sách"
                  />
                </div>
              }
            />
            <BooksGrid
              books={filteredBooks}
              isAdmin={isAdmin}
              onRequestLoan={(bookId) => actions.requestLoan({ bookId })}
              onEditBook={(book) => showBookModal(MODAL_STATES.bookEdit, book)}
              onDeleteBook={actions.deleteBook}
            />
          </section>
        )}

        {activeTab === 'loans' &&
          auth &&
          (isAdmin ? (
            <AdminDashboard
              loans={loans}
              onReturnLoan={actions.returnLoan}
              onResetData={actions.resetData}
            />
          ) : (
            <section className="loans-section">
              <SectionHeader
                eyebrow="Trạng thái mượn trả"
                title="Các giao dịch mượn trả của bạn"
                description="Theo dõi tiến độ mượn trả và chủ động hoàn trả sách đúng hạn."
              />
              {loans.length === 0 ? (
                <div className="empty-state">Bạn chưa có giao dịch mượn sách nào.</div>
              ) : (
                <ul className="loan-list">
                  {loans
                    .filter((loan) => loan.borrower?.id === auth.id)
                    .map((loan) => (
                      <li key={loan.id} className="loan-item">
                        <div>
                          <h3>{loan.book?.title ?? 'Không xác định'}</h3>
                          <p>{loan.book?.author}</p>
                          <small>
                            Mượn lúc: {new Date(loan.borrowedAt).toLocaleString('vi-VN')}
                          </small>
                        </div>
                        <div className="loan-status">
                          <span
                            className={`status-chip ${loan.status === 'returned' ? 'success' : 'warning'}`}
                          >
                            {loan.status === 'returned' ? 'Đã trả' : 'Đang mượn'}
                          </span>
                          {loan.status !== 'returned' && (
                            <button
                              type="button"
                              className="button outline small"
                              onClick={() => actions.returnLoan(loan.id)}
                            >
                              Trả sách
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                </ul>
              )}
            </section>
          ))}

        {activeTab === 'admin' && isAdmin && (
          <AdminUserManager
            users={users}
            currentUserId={auth?.id}
            onUpdateUser={actions.updateUser}
            onDeleteUser={actions.deleteUser}
          />
        )}
      </div>

      {modal.type === MODAL_STATES.login || modal.type === MODAL_STATES.register ? (
        <AuthModal
          mode={modal.type}
          onClose={closeModal}
          onSubmit={handleAuthSubmit}
          submitting={status.loading}
          error={status.error}
        />
      ) : null}

      {(modal.type === MODAL_STATES.bookCreate || modal.type === MODAL_STATES.bookEdit) && (
        <BookEditorModal
          open
          book={modal.payload}
          onClose={closeModal}
          onSubmit={handleBookSubmit}
          submitting={status.loading}
        />
      )}
    </LayoutShell>
  )
}

export default App
