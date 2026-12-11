import { useCallback, useEffect, useState } from 'react'
import { createPost, deletePost, getPosts, updatePost } from '../api/jsonplaceholder'

/**
 * Hook para listar y administrar publicaciones en estado local tras cada petición.
 */
export function usePosts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function loadPosts() {
      setLoading(true)
      setError('')
      try {
        const data = await getPosts(controller.signal)
        if (active) {
          setPosts(data)
        }
      } catch (err) {
        if (active && err.name !== 'AbortError') {
          setError(err.message || 'No se pudieron cargar las publicaciones.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadPosts()

    return () => {
      active = false
      controller.abort()
    }
  }, [reloadKey])

  async function addPost(postData) {
    const created = await createPost(postData)
    setPosts((prev) => {
      const nextId = prev.some((item) => item.id === created.id)
        ? Math.max(100, ...prev.map((item) => item.id)) + 1
        : created.id
      return [{ ...postData, ...created, id: nextId }, ...prev]
    })
  }

  async function editPost(postId, postData) {
    // JSONPlaceholder no persiste publicaciones creadas (id > 100) y responde 404/500 en PUT.
    const updated =
      postId > 100
        ? { id: postId, ...postData }
        : await updatePost(postId, { id: postId, ...postData })

    setPosts((prev) =>
      prev.map((item) =>
        item.id === postId ? { ...item, ...postData, ...updated, id: postId } : item
      )
    )
  }

  async function removePost(postId) {
    await deletePost(postId)
    setPosts((prev) => prev.filter((item) => item.id !== postId))
  }

  return { posts, loading, error, refetch, addPost, editPost, removePost }
}
