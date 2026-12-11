const BASE_URL = 'https://jsonplaceholder.typicode.com'

/**
 * Ejecuta una petición HTTP con fetch hacia JSONPlaceholder.
 */
async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      ...options.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`Error ${response.status} al consultar ${endpoint}`)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export function getUsers(signal) {
  return request('/users', { signal })
}

export function getPosts(signal) {
  return request('/posts', { signal })
}

export function getPostsByUser(userId, signal) {
  return request(`/posts?userId=${encodeURIComponent(userId)}`, { signal })
}

export function createPost(postData) {
  return request('/posts', {
    method: 'POST',
    body: JSON.stringify(postData),
  })
}

export function updatePost(postId, postData) {
  return request(`/posts/${encodeURIComponent(postId)}`, {
    method: 'PUT',
    body: JSON.stringify(postData),
  })
}

export function deletePost(postId) {
  return request(`/posts/${encodeURIComponent(postId)}`, {
    method: 'DELETE',
  })
}
