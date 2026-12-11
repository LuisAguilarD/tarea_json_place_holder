import { Link } from 'react-router-dom'
import { formatId } from '../utils/format'

/**
 * Tarjeta de publicación con autor opcional y acciones de edición/eliminación.
 */
export function PostCard({ post, author, onEdit, onDelete, isDeleting = false, showAuthorLink = true }) {
  const authorLabel = author ? `${author.name} · @${author.username}` : `Usuario #${post.userId}`

  return (
    <article className="card post-card">
      <div className="post-card-top">
        <span className="post-id-label">POST #{formatId(post.id)}</span>
        <span className="meta-text">{authorLabel}</span>
      </div>

      <h2 className="post-title">{post.title}</h2>
      <p className="post-body">{post.body}</p>

      {(showAuthorLink || onEdit || onDelete) && (
        <div className="card-footer">
          <div>
            {showAuthorLink ? (
              <Link className="text-link" to={`/usuarios/${post.userId}`}>
                Ver publicaciones del autor
              </Link>
            ) : (
              <span className="meta-text">Autor #{post.userId}</span>
            )}
          </div>

          {(onEdit || onDelete) && (
            <div className="post-actions">
              {onEdit ? (
                <button type="button" className="btn btn-sm" onClick={() => onEdit(post)} disabled={isDeleting}>
                  Editar
                </button>
              ) : null}
              {onDelete ? (
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(post)}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Eliminando...' : 'Eliminar'}
                </button>
              ) : null}
            </div>
          )}
        </div>
      )}
    </article>
  )
}
