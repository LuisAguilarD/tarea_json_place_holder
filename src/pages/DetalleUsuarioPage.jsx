import { Link, useParams } from 'react-router-dom'
import { PostCard } from '../components/PostCard'
import { EmptyState, ErrorState, LoadingState } from '../components/StatusMessage'
import { useUserPosts } from '../hooks/useUserPosts'
import { getInitials } from '../utils/format'

/**
 * Vista de detalle de un usuario y sus publicaciones filtradas.
 */
export function DetalleUsuarioPage() {
  const { id } = useParams()
  const { user, posts, loading, error, refetch } = useUserPosts(id)

  return (
    <>
      <div className="detail-topbar">
        <Link to="/usuarios" className="btn">
          ← Volver a usuarios
        </Link>
        <span className="mono-badge">GET /posts?userId={id}</span>
      </div>

      {loading ? (
        <LoadingState message="Cargando perfil y publicaciones del usuario..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : user ? (
        <>
          <section className="card profile-card" aria-label="Información del usuario">
            <div className="profile-main">
              <span className="avatar avatar-lg">{getInitials(user.name)}</span>
              <div>
                <div className="profile-name-row">
                  <h1 className="page-title">{user.name}</h1>
                  <span className="profile-handle">@{user.username}</span>
                </div>
                <p className="profile-meta">
                  {user.email} · {user.website}
                </p>
                <p className="profile-meta">
                  {user.company?.name || 'Sin empresa'} · {user.address?.city || 'Sin ciudad'}
                </p>
              </div>
            </div>

            <div className="profile-stat-box">
              <div className="profile-stat-num">{posts.length}</div>
              <div className="profile-stat-label">Publicaciones</div>
            </div>
          </section>

          <section>
            <div className="section-header">
              <h2 className="section-title">Publicaciones ({posts.length})</h2>
            </div>

            {posts.length === 0 ? (
              <EmptyState message="Este usuario aún no tiene publicaciones registradas." />
            ) : (
              <div className="posts-grid">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    author={user}
                    showAuthorLink={false}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      ) : null}
    </>
  )
}
