import { useMemo, useState } from 'react'
import PropTypes from 'prop-types'

const MODES = {
  login: {
    title: 'Chào mừng trở lại',
    subtitle: 'Đăng nhập để tiếp tục quản lý thư viện của bạn.',
    cta: 'Đăng nhập',
    switchText: 'Chưa có tài khoản?',
    switchLabel: 'Đăng ký',
    showName: false,
  },
  register: {
    title: 'Khởi tạo tài khoản mới',
    subtitle: 'Trải nghiệm mượn trả sách trực tuyến nhanh chóng.',
    cta: 'Đăng ký',
    switchText: 'Đã có tài khoản?',
    switchLabel: 'Đăng nhập',
    showName: true,
  },
}

export const AuthModal = ({ mode, onClose, onSubmit, submitting, error }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const config = useMemo(() => MODES[mode], [mode])

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(formData)
  }

  const toggleMode = () => {
    onClose(mode === 'login' ? 'register' : 'login', true)
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card auth-modal">
        <button
          type="button"
          className="modal-close"
          onClick={() => onClose(null)}
          aria-label="Đóng"
        >
          ✕
        </button>
        <div className="modal-illustration" aria-hidden="true">
          <div className="glow" />
          <p>
            Mini Library giúp bạn mượn sách, quản lý danh mục và theo dõi trạng thái trả sách trên
            mọi thiết bị. Kiến trúc 3 lớp giúp hệ thống vận hành linh hoạt và mở rộng dễ dàng.
          </p>
        </div>
        <form className="modal-form" onSubmit={handleSubmit}>
          <h2>{config.title}</h2>
          <p className="form-subtitle">{config.subtitle}</p>
          {config.showName && (
            <label className="form-field">
              <span>Họ và tên</span>
              <input
                type="text"
                value={formData.name}
                onChange={handleChange('name')}
                placeholder="Nguyễn Văn A"
                required
              />
            </label>
          )}
          <label className="form-field">
            <span>Email</span>
            <input
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              placeholder="ban@mini-library.vn"
              required
            />
          </label>
          <label className="form-field">
            <span>Mật khẩu</span>
            <input
              type="password"
              value={formData.password}
              onChange={handleChange('password')}
              placeholder="••••••••"
              minLength={6}
              required
            />
          </label>
          {error && <div className="form-error">{error}</div>}
          <button type="submit" className="button solid full" disabled={submitting}>
            {submitting ? 'Đang xử lý…' : config.cta}
          </button>
          <p className="switch-mode">
            {config.switchText}{' '}
            <button type="button" className="link-button" onClick={toggleMode}>
              {config.switchLabel}
            </button>
          </p>
        </form>
      </div>
    </div>
  )
}

AuthModal.propTypes = {
  mode: PropTypes.oneOf(['login', 'register']).isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  submitting: PropTypes.bool,
  error: PropTypes.string,
}

AuthModal.defaultProps = {
  submitting: false,
  error: null,
}
