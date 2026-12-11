import { useState } from 'react'
import { FeedbackBanner } from './StatusMessage'

/**
 * Modal de creación y edición de publicaciones con validación de campos vacíos.
 */
export function PostFormModal({ initialPost, users, onSubmit, onClose }) {
  const isEditing = Boolean(initialPost)
  const [userId, setUserId] = useState(() =>
    initialPost?.userId ? String(initialPost.userId) : users[0] ? String(users[0].id) : ''
  )
  const [title, setTitle] = useState(() => initialPost?.title || '')
  const [body, setBody] = useState(() => initialPost?.body || '')
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function validate() {
    const nextErrors = {}
    if (!userId) {
      nextErrors.userId = 'Selecciona un autor.'
    }
    if (!title.trim()) {
      nextErrors.title = 'El título no puede estar vacío.'
    }
    if (!body.trim()) {
      nextErrors.body = 'El contenido no puede estar vacío.'
    }
    setFieldErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitError('')

    if (!validate()) {
      return
    }

    setSubmitting(true)
    try {
      await onSubmit({
        userId: Number(userId),
        title: title.trim(),
        body: body.trim(),
      })
    } catch (err) {
      setSubmitError(err.message || 'No se pudo guardar la publicación.')
      setSubmitting(false)
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="post-form-title">
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="post-form-title" className="section-title">
            {isEditing ? `Editar publicación #${initialPost.id}` : 'Nueva publicación'}
          </h2>
          <button type="button" className="btn btn-sm" onClick={onClose} disabled={submitting}>
            Cancelar
          </button>
        </div>

        <FeedbackBanner type="error" message={submitError} />

        <form className="post-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label className="form-label" htmlFor="post-author">
              Autor
            </label>
            <select
              id="post-author"
              className={`form-control${fieldErrors.userId ? ' form-control-error' : ''}`}
              value={userId}
              onChange={(event) => {
                setUserId(event.target.value)
                if (fieldErrors.userId) {
                  setFieldErrors((prev) => ({ ...prev, userId: '' }))
                }
              }}
              disabled={submitting}
            >
              <option value="">Selecciona un autor</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} (@{user.username})
                </option>
              ))}
            </select>
            {fieldErrors.userId ? <span className="field-error">{fieldErrors.userId}</span> : null}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="post-title">
              Título
            </label>
            <input
              id="post-title"
              type="text"
              className={`form-control${fieldErrors.title ? ' form-control-error' : ''}`}
              value={title}
              onChange={(event) => {
                setTitle(event.target.value)
                if (fieldErrors.title) {
                  setFieldErrors((prev) => ({ ...prev, title: '' }))
                }
              }}
              placeholder="Escribe el título de la publicación"
              disabled={submitting}
            />
            {fieldErrors.title ? <span className="field-error">{fieldErrors.title}</span> : null}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="post-body">
              Contenido
            </label>
            <textarea
              id="post-body"
              rows="4"
              className={`form-control${fieldErrors.body ? ' form-control-error' : ''}`}
              value={body}
              onChange={(event) => {
                setBody(event.target.value)
                if (fieldErrors.body) {
                  setFieldErrors((prev) => ({ ...prev, body: '' }))
                }
              }}
              placeholder="Escribe el contenido de la publicación"
              disabled={submitting}
            />
            {fieldErrors.body ? <span className="field-error">{fieldErrors.body}</span> : null}
          </div>

          <div className="form-actions">
            <button type="button" className="btn" onClick={onClose} disabled={submitting}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Publicar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
