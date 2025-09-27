import PropTypes from 'prop-types'

export const HeroShowcase = ({ onExplore }) => {
  return (
    <section className="hero-showcase" id="gioi-thieu">
      <div className="hero-copy">
        <h2>Biến mọi thao tác mượn trả sách thành trải nghiệm số trọn vẹn.</h2>
        <p>
          Mini Library là hệ thống thư viện trực tuyến mã nguồn mở, giúp bạn quản lý kho sách và
          theo dõi giao dịch mượn trả nhanh chóng không cần tốn thời gian đến thư viện trả sách.
        </p>
        <ul className="hero-feature-list">
          <li>💾 Kho sách trực tuyến cập nhật theo thời gian thực.</li>
          <li>📊 Dashboard quản trị theo dõi tình trạng mượn trả và tồn kho.</li>
        </ul>
        <div className="hero-actions">
          <button type="button" className="button solid" onClick={onExplore}>
            Trải nghiệm danh mục sách
          </button>
          <button type="button" className="button ghost" onClick={() => onExplore('features')}>
            Xem thống kê thư viện
          </button>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="journey-timeline">
          <div className="timeline-step">
            <span>1</span>
            <p>Người dùng đăng ký tài khoản và khám phá kho sách.</p>
          </div>
          <div className="timeline-divider" />
          <div className="timeline-step">
            <span>2</span>
            <p>Mượn sách trực tuyến, hệ thống tự động ghi nhận tồn kho.</p>
          </div>
          <div className="timeline-divider" />
          <div className="timeline-step">
            <span>3</span>
            <p>Admin kiểm soát mượn trả và cập nhật danh mục chỉ bằng vài thao tác.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

HeroShowcase.propTypes = {
  onExplore: PropTypes.func,
}

HeroShowcase.defaultProps = {
  onExplore: () => {},
}
