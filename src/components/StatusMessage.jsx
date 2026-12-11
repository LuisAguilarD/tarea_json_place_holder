export function LoadingState({ message = 'Cargando datos...' }) {
  return (
    <div className="status-box" role="status" aria-live="polite">
      <p className="meta-text">{message}</p>
    </div>
  )
}

export function ErrorState({ message = 'Ocurrió un error al consultar la API.', onRetry }) {
  return (
    <div className="status-box status-box-error" role="alert">
      <p>{message}</p>
      {onRetry ? (
        <button type="button" className="btn btn-sm" onClick={onRetry}>
          Reintentar
        </button>
      ) : null}
    </div>
  )
}

export function EmptyState({ message, action }) {
  return (
    <div className="status-box">
      <p className="meta-text">{message}</p>
      {action || null}
    </div>
  )
}

export function FeedbackBanner({ type = 'success', message, onClose }) {
  if (!message) return null
  const toneClass = type === 'error' ? 'feedback-error' : 'feedback-success'

  return (
    <div className={`feedback-banner ${toneClass}`} role={type === 'error' ? 'alert' : 'status'}>
      <span>{message}</span>
      {onClose ? (
        <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Cerrar mensaje">
          Cerrar
        </button>
      ) : null}
    </div>
  )
}
