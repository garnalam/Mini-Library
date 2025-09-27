import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { SectionHeader } from './SectionHeader'

const ROLE_OPTIONS = [
  { value: 'admin', label: 'Quản trị' },
  { value: 'member', label: 'Bạn đọc' },
]

const UserRow = ({ user, onSave, onDelete, disableDelete }) => {
  const [form, setForm] = useState({
    name: user.name ?? '',
    email: user.email ?? '',
    role: user.role ?? 'member',
  })
  const [isDirty, setIsDirty] = useState(false)

  useEffect(() => {
    setForm({ name: user.name ?? '', email: user.email ?? '', role: user.role ?? 'member' })
    setIsDirty(false)
  }, [user])

  const handleChange = (field) => (event) => {
    const value = event.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    setIsDirty(true)
  }

  return (
    <tr>
      <td>
        <label className="table-editable">
          <span className="table-editable-label">Tên</span>
          <input type="text" value={form.name} onChange={handleChange('name')} />
        </label>
      </td>
      <td>
        <label className="table-editable">
          <span className="table-editable-label">Email</span>
          <input type="email" value={form.email} onChange={handleChange('email')} />
        </label>
      </td>
      <td>
        <label className="table-editable">
          <span className="table-editable-label">Vai trò</span>
          <select value={form.role} onChange={handleChange('role')}>
            {ROLE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </td>
      <td className="user-actions">
        <button
          type="button"
          className="button solid small"
          onClick={() => onSave(form)}
          disabled={!isDirty}
        >
          Lưu
        </button>
        <button
          type="button"
          className="button outline small"
          onClick={() => onDelete()}
          disabled={disableDelete}
        >
          Xóa
        </button>
      </td>
    </tr>
  )
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string,
    email: PropTypes.string,
    role: PropTypes.string,
  }).isRequired,
  onSave: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  disableDelete: PropTypes.bool,
}

UserRow.defaultProps = {
  disableDelete: false,
}

export const AdminUserManager = ({ users, currentUserId, onUpdateUser, onDeleteUser }) => {
  const adminCount = users.filter((user) => user.role === 'admin').length

  return (
    <section className="admin-dashboard">
      <SectionHeader
        eyebrow="Bảng điều khiển admin"
        title="Quản lý tài khoản người dùng"
        description="Cập nhật thông tin, phân quyền và duy trì trạng thái tài khoản trong hệ thống thư viện."
      />
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Tên hiển thị</th>
              <th>Email đăng nhập</th>
              <th>Vai trò</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty-cell">
                  Chưa có người dùng nào trong hệ thống.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  onSave={(form) => onUpdateUser(user.id, form)}
                  onDelete={() => onDeleteUser(user.id)}
                  disableDelete={
                    user.id === currentUserId || (user.role === 'admin' && adminCount <= 1)
                  }
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

AdminUserManager.propTypes = {
  users: PropTypes.arrayOf(UserRow.propTypes.user).isRequired,
  currentUserId: PropTypes.string,
  onUpdateUser: PropTypes.func.isRequired,
  onDeleteUser: PropTypes.func.isRequired,
}

AdminUserManager.defaultProps = {
  currentUserId: undefined,
}
