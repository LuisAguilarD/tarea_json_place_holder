import { useCallback, useEffect, useState } from 'react'
import { getUsers } from '../api/jsonplaceholder'

/**
 * Hook para obtener el listado de usuarios con estado de carga y error.
 */
export function useUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function loadUsers() {
      setLoading(true)
      setError('')
      try {
        const data = await getUsers(controller.signal)
        if (active) {
          setUsers(data)
        }
      } catch (err) {
        if (active && err.name !== 'AbortError') {
          setError(err.message || 'No se pudieron cargar los usuarios.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadUsers()

    return () => {
      active = false
      controller.abort()
    }
  }, [reloadKey])

  return { users, loading, error, refetch }
}
