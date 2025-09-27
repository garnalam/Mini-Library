const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000'

const buildUrl = (path) => {
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  return `${API_BASE_URL}${path}`
}

const parseResponse = async (response) => {
  const text = await response.text()
  const data = text ? JSON.parse(text) : null
  if (!response.ok) {
    const message = data?.error ?? `Không thể hoàn thành yêu cầu (HTTP ${response.status})`
    throw new Error(message)
  }
  return data
}

const request = async (method, path, body, customOptions = {}) => {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(customOptions.headers ?? {}),
    },
    ...customOptions,
  }
  if (body !== undefined) {
    options.body = JSON.stringify(body)
  }

  const response = await fetch(buildUrl(path), options)
  return parseResponse(response)
}

export const libraryService = {
  register: (payload) => request('POST', '/auth/register', payload),
  login: (payload) => request('POST', '/auth/login', payload),
  listBooks: () => request('GET', '/books'),
  saveBook: (payload) => request('POST', '/books', payload),
  updateBook: (id, payload) => request('PUT', `/books/${id}`, payload),
  deleteBook: (id) => request('DELETE', `/books/${id}`),
  createLoan: (payload) => request('POST', '/loans', payload),
  returnLoan: (payload) => request('POST', '/loans/return', payload),
  listLoans: () => request('GET', '/loans'),
  listUsers: () => request('GET', '/users'),
  updateUser: (payload) => request('POST', '/users/update', payload),
  deleteUser: (payload) => request('POST', '/users/delete', payload),
}
