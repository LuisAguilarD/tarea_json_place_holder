import { useState } from 'react'
import { PostCard } from '../components/PostCard'
import { PostFormModal } from '../components/PostFormModal'
import { EmptyState, ErrorState, FeedbackBanner, LoadingState } from '../components/StatusMessage'
import { usePosts } from '../hooks/usePosts'
import { useUsers } from '../hooks/useUsers'

/**
 * Vista para listar, crear, editar y eliminar publicaciones.
 */
export function PublicacionesPage() {
  const {
    posts,
    loading: loadingPosts,
    error: errorPosts,
    refetch: refetchPosts,
    addPost,
    editPost,
    removePost,
  } = usePosts()
  const { users, loading: loadingUsers, error: errorUsers, refetch: refetchUsers } = useUsers()

  const [isCreating, setIsCreating] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [feedback, setFeedback] = useState(null)

  const loading = loadingPosts || loadingUsers
  const error = errorPosts || errorUsers
  const usersById = new Map(users.map((user) => [user.id, user]))

  function handleRetry() {
    if (errorPosts) refetchPosts()
    if (errorUsers) refetchUsers()
  }

  async function handleCreateSubmit(formData) {
    await addPost(formData)
    setIsCreating(false)
    setFeedback({ type: 'success', message: 'Publicación creada correctamente.' })
  }

  async function handleEditSubmit(formData) {
    await editPost(editingPost.id, formData)
    setEditingPost(null)
    setFeedback({ type: 'success', message: 'Publicación actualizada correctamente.' })
  }

  async function handleDelete(post) {
    setDeletingId(post.id)
    setFeedback(null)
    try {
      await removePost(post.id)
      setFeedback({ type: 'success', message: `Publicación #${post.id} eliminada correctamente.` })
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'No se pudo eliminar la publicación.',
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <>
      <header className="page-header">
        <div>
          <div className="page-eyebrow">
            <span>GET /posts · {posts.length} artículos</span>
          </div>
          <h1 className="page-title">Publicaciones</h1>
          <p className="page-subtitle">
            Artículos generados por los usuarios de la plataforma con opciones para crear, editar y eliminar.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setFeedback(null)
            setIsCreating(true)
          }}
          disabled={loading || Boolean(error)}
        >
          + Nueva publicación
        </button>
      </header>

      <FeedbackBanner
        type={feedback?.type}
        message={feedback?.message}
        onClose={() => setFeedback(null)}
      />

      {loading ? (
        <LoadingState message="Cargando publicaciones..." />
      ) : error ? (
        <ErrorState message={error} onRetry={handleRetry} />
      ) : posts.length === 0 ? (
        <EmptyState
          message="No hay publicaciones para mostrar."
          action={
            <button type="button" className="btn btn-primary" onClick={() => setIsCreating(true)}>
              + Nueva publicación
            </button>
          }
        />
      ) : (
        <section className="posts-grid" aria-label="Listado de publicaciones">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              author={usersById.get(post.userId)}
              onEdit={(item) => {
                setFeedback(null)
                setEditingPost(item)
              }}
              onDelete={handleDelete}
              isDeleting={deletingId === post.id}
            />
          ))}
        </section>
      )}

      {isCreating ? (
        <PostFormModal
          users={users}
          onSubmit={handleCreateSubmit}
          onClose={() => setIsCreating(false)}
        />
      ) : null}

      {editingPost ? (
        <PostFormModal
          initialPost={editingPost}
          users={users}
          onSubmit={handleEditSubmit}
          onClose={() => setEditingPost(null)}
        />
      ) : null}
    </>
  )
}
