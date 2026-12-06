import { request } from './request.js'

export function getProjects(signal) {
  return request('/api/projects', { signal })
}

export function getProject(id, signal) {
  return request(`/api/projects/${id}`, { signal })
}

export function createProject(project) {
  return request('/api/projects', { method: 'POST', body: project })
}

export function updateProject(id, project) {
  return request(`/api/projects/${id}`, { method: 'PUT', body: project })
}

export function deleteProject(id) {
  return request(`/api/projects/${id}`, { method: 'DELETE' })
}
