import PropTypes from 'prop-types'
import { SectionHeader } from './SectionHeader'

const LoanRow = ({ loan, onReturn }) => {
  const isReturned = loan.status === 'returned'
  return (
    <tr>
      <td>
        <div className="table-title">{loan.book?.title ?? 'Không xác định'}</div>
        <div className="table-meta">{loan.book?.author}</div>
      </td>
      <td>
        <div className="table-title">{loan.borrower?.name ?? 'N/A'}</div>
        <div className="table-meta">{loan.borrower?.email}</div>
      </td>
      <td>
        <span className={`status-chip ${isReturned ? 'success' : 'warning'}`}>
          {isReturned ? 'Đã trả' : 'Đang mượn'}
        </span>
      </td>
      <td>
        <div className="table-meta">{new Date(loan.borrowedAt).toLocaleString('vi-VN')}</div>
      </td>
      <td>
        {loan.returnedAt ? (
          <div className="table-meta">{new Date(loan.returnedAt).toLocaleString('vi-VN')}</div>
        ) : (
          <button type="button" className="button outline small" onClick={() => onReturn(loan.id)}>
            Xác nhận trả
          </button>
        )}
      </td>
    </tr>
  )
}

LoanRow.propTypes = {
  loan: PropTypes.shape({
    id: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    borrowedAt: PropTypes.string.isRequired,
    returnedAt: PropTypes.string,
    book: PropTypes.shape({
      title: PropTypes.string,
      author: PropTypes.string,
    }),
    borrower: PropTypes.shape({
      name: PropTypes.string,
      email: PropTypes.string,
    }),
  }).isRequired,
  onReturn: PropTypes.func,
}

LoanRow.defaultProps = {
  onReturn: () => {},
}

export const AdminDashboard = ({ loans, onReturnLoan, onResetData }) => {
  return (
    <section className="admin-dashboard">
      <SectionHeader
        eyebrow="Trạng thái mượn trả"
        title="Theo dõi mượn trả"
        description="Giám sát tất cả giao dịch mượn trả, đảm bảo sách luôn sẵn sàng cho bạn đọc."
        actions={
          <button type="button" className="button ghost" onClick={onResetData}>
            Reset dữ liệu demo
          </button>
        }
      />
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Sách</th>
              <th>Người mượn</th>
              <th>Trạng thái</th>
              <th>Mượn lúc</th>
              <th>Trả lúc</th>
            </tr>
          </thead>
          <tbody>
            {loans.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-cell">
                  Chưa có giao dịch nào.
                </td>
              </tr>
            ) : (
              loans.map((loan) => <LoanRow key={loan.id} loan={loan} onReturn={onReturnLoan} />)
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

AdminDashboard.propTypes = {
  loans: PropTypes.arrayOf(LoanRow.propTypes.loan).isRequired,
  onReturnLoan: PropTypes.func,
  onResetData: PropTypes.func,
}

AdminDashboard.defaultProps = {
  onReturnLoan: () => {},
  onResetData: () => {},
}
