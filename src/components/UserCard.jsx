import { Link } from 'react-router-dom'
import { formatId, getInitials } from '../utils/format'

/**
 * Tarjeta de resumen de usuario con enlace a sus publicaciones.
 */
export function UserCard({ user }) {
  const avatarTone = user.id % 2 === 0 ? 'avatar-b' : 'avatar-a'

  return (
    <article className="card user-card">
      <div className="user-card-header">
        <div className="user-identity">
          <span className={`avatar ${avatarTone}`}>{getInitials(user.name)}</span>
          <div>
            <h2 className="user-name">{user.name}</h2>
            <p className="user-username">@{user.username}</p>
          </div>
        </div>
        <span className="user-id">#{formatId(user.id)}</span>
      </div>

      <div className="user-details">
        <span>{user.email}</span>
        <span>{user.company?.name || 'Sin empresa'}</span>
      </div>

      <div className="card-footer">
        <span className="meta-text">Usuario #{user.id}</span>
        <Link className="text-link" to={`/usuarios/${user.id}`}>
          Ver publicaciones
        </Link>
      </div>
    </article>
  )
}
