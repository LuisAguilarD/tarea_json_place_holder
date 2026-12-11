import { EmptyState, ErrorState, LoadingState } from '../components/StatusMessage'
import { UserCard } from '../components/UserCard'
import { useUsers } from '../hooks/useUsers'

/**
 * Vista del directorio de usuarios.
 */
export function UsuariosPage() {
  const { users, loading, error, refetch } = useUsers()

  return (
    <>
      <header className="page-header">
        <div>
          <div className="page-eyebrow">
            <span>GET /users · {users.length} resultados</span>
          </div>
          <h1 className="page-title">Usuarios</h1>
          <p className="page-subtitle">
            Directorio de autores registrados con sus datos de contacto y empresa.
          </p>
        </div>
      </header>

      {loading ? (
        <LoadingState message="Cargando usuarios..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : users.length === 0 ? (
        <EmptyState message="No se encontraron usuarios." />
      ) : (
        <section className="users-grid" aria-label="Listado de usuarios">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </section>
      )}
    </>
  )
}
