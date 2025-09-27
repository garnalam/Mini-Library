import PropTypes from 'prop-types'

export const SectionHeader = ({ eyebrow, title, description, actions }) => {
  return (
    <header className="section-header">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {actions && <div className="section-actions">{actions}</div>}
    </header>
  )
}

SectionHeader.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  actions: PropTypes.node,
}

SectionHeader.defaultProps = {
  eyebrow: null,
  description: null,
  actions: null,
}
