import { useCallback, useEffect, useState } from 'react'
import { getPostsByUser, getUsers } from '../api/jsonplaceholder'

/**
 * Hook para obtener un usuario y sus publicaciones filtradas por userId.
 */
export function useUserPosts(userId) {
  const [user, setUser] = useState(null)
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

    async function loadUserAndPosts() {
      setLoading(true)
      setError('')
      try {
        const numericId = Number(userId)
        const [usersData, postsData] = await Promise.all([
          getUsers(controller.signal),
          getPostsByUser(userId, controller.signal),
        ])
        if (!active) return

        const foundUser = usersData.find((item) => item.id === numericId) || null
        if (!foundUser) {
          setUser(null)
          setPosts([])
          setError('No se encontró el usuario solicitado.')
        } else {
          setUser(foundUser)
          setPosts(postsData)
        }
      } catch (err) {
        if (active && err.name !== 'AbortError') {
          setError(err.message || 'No se pudo cargar el detalle del usuario.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadUserAndPosts()

    return () => {
      active = false
      controller.abort()
    }
  }, [userId, reloadKey])

  return { user, posts, loading, error, refetch }
}
