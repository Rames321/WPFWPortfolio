export class ApiError extends Error {
  constructor(status, fouten) {
    super(`De API gaf status ${status}`)
    this.status = status
    this.fouten = fouten
  }
}

async function haalCsrfToken() {
  const response = await fetch('/api/auth/csrf', { credentials: 'include' })
  const data = await response.json()
  return data.token
}

export async function request(url, options = {}) {
  const method = options.method ?? 'GET'
  const headers = {}

  if (options.body) {
    headers['Content-Type'] = 'application/json'
  }

  if (method !== 'GET') {
    headers['X-XSRF-TOKEN'] = await haalCsrfToken()
  }

  const response = await fetch(url, {
    method,
    body: options.body ? JSON.stringify(options.body) : undefined,
    headers,
    credentials: 'include',
    signal: options.signal,
  })

  const tekst = await response.text()
  const data = tekst ? JSON.parse(tekst) : null

  if (!response.ok) {
    throw new ApiError(response.status, data?.errors ?? null)
  }

  return data
}
