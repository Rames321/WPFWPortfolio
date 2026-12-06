import { request } from './request.js'

export function getBlogposts(signal) {
  return request('/api/blogposts', { signal })
}

export function getBlogpost(id, signal) {
  return request(`/api/blogposts/${id}`, { signal })
}

export function createBlogpost(blogpost) {
  return request('/api/blogposts', { method: 'POST', body: blogpost })
}

export function updateBlogpost(id, blogpost) {
  return request(`/api/blogposts/${id}`, { method: 'PUT', body: blogpost })
}

export function deleteBlogpost(id) {
  return request(`/api/blogposts/${id}`, { method: 'DELETE' })
}
