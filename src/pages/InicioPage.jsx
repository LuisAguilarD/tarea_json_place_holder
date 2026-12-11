import { Link } from 'react-router-dom'
import { EmptyState, ErrorState, LoadingState } from '../components/StatusMessage'
import { usePosts } from '../hooks/usePosts'
import { useUsers } from '../hooks/useUsers'
import { formatId, getInitials } from '../utils/format'

/**
 * Vista de inicio con resumen de recursos y accesos directos.
 */
export function InicioPage() {
  const { users, loading: loadingUsers, error: errorUsers, refetch: refetchUsers } = useUsers()
  const { posts, loading: loadingPosts, error: errorPosts, refetch: refetchPosts } = usePosts()

  const loading = loadingUsers || loadingPosts
  const error = errorUsers || errorPosts

  const usersById = new Map(users.map((user) => [user.id, user]))
  const recentPosts = posts.slice(0, 3)
  const featuredUsers = users.slice(0, 4)

  function handleRetry() {
    if (errorUsers) refetchUsers()
    if (errorPosts) refetchPosts()
  }

  return (
    <>
      <header className="page-header">
        <div>
          <div className="page-eyebrow">
            <span className="mono-badge">GET /users · /posts</span>
            <span className="meta-text">Datos de prueba en vivo</span>
          </div>
          <h1 className="page-title page-title-hero">
            Explora usuarios y publicaciones de JSONPlaceholder
          </h1>
          <p className="page-subtitle">
            Consulta perfiles, publicaciones y recursos asociados en una interfaz clara y lista
            para inspeccionar respuestas REST.
          </p>
        </div>

        <div className="header-actions">
          <Link to="/publicaciones" className="btn btn-primary">
            Explorar publicaciones
          </Link>
          <Link to="/usuarios" className="btn">
            Ver usuarios
          </Link>
        </div>
      </header>

      {loading ? (
        <LoadingState message="Cargando resumen de usuarios y publicaciones..." />
      ) : error ? (
        <ErrorState message={error} onRetry={handleRetry} />
      ) : (
        <>
          <section className="stats-grid" aria-label="Resumen de recursos">
            <div className="card stat-card">
              <div className="stat-card-top">
                <span className="stat-label">Usuarios</span>
                <span className="mono-badge">/users</span>
              </div>
              <div className="stat-value">{users.length}</div>
              <p className="stat-hint">Perfiles con empresa</p>
            </div>

            <div className="card stat-card">
              <div className="stat-card-top">
                <span className="stat-label">Publicaciones</span>
                <span className="mono-badge">/posts</span>
              </div>
              <div className="stat-value">{posts.length}</div>
              <p className="stat-hint">Artículos disponibles</p>
            </div>
          </section>

          <section className="home-split">
            <div>
              <div className="section-header">
                <h2 className="section-title">Publicaciones recientes</h2>
                <Link to="/publicaciones" className="text-link">
                  Ver todas ({posts.length})
                </Link>
              </div>

              {recentPosts.length === 0 ? (
                <EmptyState message="No hay publicaciones disponibles." />
              ) : (
                <div className="stack-list">
                  {recentPosts.map((post) => {
                    const author = usersById.get(post.userId)
                    return (
                      <article key={post.id} className="card post-card">
                        <div className="post-card-top">
                          <span className="post-id-label">POST #{formatId(post.id)}</span>
                          <span className="meta-text">
                            {author ? `${author.name} · @${author.username}` : `Usuario #${post.userId}`}
                          </span>
                        </div>
                        <h3 className="post-title">{post.title}</h3>
                        <p className="post-body">{post.body}</p>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>

            <div>
              <div className="section-header">
                <h2 className="section-title">Autores destacados</h2>
                <Link to="/usuarios" className="text-link">
                  Ver todos ({users.length})
                </Link>
              </div>

              {featuredUsers.length === 0 ? (
                <EmptyState message="No hay usuarios disponibles." />
              ) : (
                <div className="stack-list">
                  {featuredUsers.map((user) => {
                    const avatarTone = user.id % 2 === 0 ? 'avatar-b' : 'avatar-a'
                    return (
                      <article key={user.id} className="card user-card-header">
                        <div className="user-identity">
                          <span className={`avatar ${avatarTone}`}>{getInitials(user.name)}</span>
                          <div>
                            <h3 className="user-name">{user.name}</h3>
                            <p className="user-username">
                              @{user.username} · {user.company?.name || 'Sin empresa'}
                            </p>
                          </div>
                        </div>
                        <Link to={`/usuarios/${user.id}`} className="text-link">
                          Ver detalle
                        </Link>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </>
  )
}
