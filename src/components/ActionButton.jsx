export default function ActionButton({ children, onClick, href, type = 'button' }) {
  if (href) {
    return (
      <a className="action-button" href={href}>
        {children}
      </a>
    )
  }

  return (
    <button className="action-button" onClick={onClick} type={type}>
      {children}
    </button>
  )
}
