import { useCallback, useEffect, useMemo, useState } from 'react'
import { libraryService } from '../../business/libraryService'

const AUTH_STORAGE_KEY = 'mini-library-auth'

const persistUser = (user) => {
  if (typeof window === 'undefined') return
  if (!user) {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    return
  }
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
}

const readPersistedUser = () => {
  if (typeof window === 'undefined') return null
  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch (error) {
    console.error('Failed to parse persisted user', error)
    return null
  }
}

const flattenLoans = (loans, books, users, currentUser) =>
  loans.map((loan) => ({
    ...loan,
    book: books.find((book) => book.id === loan.bookId) ?? null,
    borrower:
      users.find((user) => user.id === loan.userId) ??
      (loan.userId === currentUser?.id ? currentUser : null),
  }))

export const useLibrary = () => {
  const [auth, setAuth] = useState(readPersistedUser)
  const [books, setBooks] = useState([])
  const [users, setUsers] = useState([])
  const [loans, setLoans] = useState([])
  const [status, setStatus] = useState({ loading: false, error: null })

  const isAdmin = auth?.role === 'admin'

  const startLoading = useCallback(() => setStatus({ loading: true, error: null }), [])
  const finishSuccess = useCallback(() => setStatus({ loading: false, error: null }), [])
  const finishError = useCallback((error) => setStatus({ loading: false, error }), [])

  const handleAuth = useCallback((user) => {
    setAuth(user)
    persistUser(user)
  }, [])

  const fetchBooks = useCallback(async () => {
    const { books: nextBooks } = await libraryService.listBooks()
    setBooks(nextBooks)
  }, [])

  const fetchLoans = useCallback(async () => {
    const { loans: nextLoans } = await libraryService.listLoans()
    setLoans(nextLoans)
  }, [])

  const fetchUsersForAdmin = useCallback(async () => {
    if (!isAdmin) return
    const { users: nextUsers } = await libraryService.listUsers()
    setUsers(nextUsers)
  }, [isAdmin])

  const loadInitialData = useCallback(async () => {
    startLoading()
    try {
      await Promise.all([fetchBooks(), fetchLoans()])
      if (isAdmin) {
        await fetchUsersForAdmin()
      } else {
        setUsers(auth ? [auth] : [])
      }
      finishSuccess()
    } catch (error) {
      console.error(error)
      finishError(error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.')
    }
  }, [
    auth,
    fetchBooks,
    fetchLoans,
    fetchUsersForAdmin,
    finishError,
    finishSuccess,
    isAdmin,
    startLoading,
  ])

  useEffect(() => {
    loadInitialData()
  }, [loadInitialData])

  const register = useCallback(
    async (payload) => {
      startLoading()
      try {
        const { user } = await libraryService.register(payload)
        handleAuth(user)
        finishSuccess()
        return user
      } catch (error) {
        finishError(error instanceof Error ? error.message : 'Đăng ký thất bại.')
        throw error
      }
    },
    [finishError, finishSuccess, handleAuth, startLoading],
  )

  const login = useCallback(
    async (payload) => {
      startLoading()
      try {
        const { user } = await libraryService.login(payload)
        handleAuth(user)
        await loadInitialData()
        finishSuccess()
        return user
      } catch (error) {
        finishError(error instanceof Error ? error.message : 'Đăng nhập thất bại.')
        throw error
      }
    },
    [finishError, finishSuccess, handleAuth, loadInitialData, startLoading],
  )

  const logout = useCallback(() => {
    handleAuth(null)
  }, [handleAuth])

  const saveBook = useCallback(
    async (payload) => {
      startLoading()
      try {
        await libraryService.saveBook(payload)
        await fetchBooks()
        finishSuccess()
      } catch (error) {
        finishError(error instanceof Error ? error.message : 'Cập nhật sách thất bại.')
        throw error
      }
    },
    [fetchBooks, finishError, finishSuccess, startLoading],
  )

  const updateBook = useCallback(
    async (bookId, payload) => {
      startLoading()
      try {
        await libraryService.updateBook(bookId, payload)
        await fetchBooks()
        finishSuccess()
      } catch (error) {
        finishError(error instanceof Error ? error.message : 'Cập nhật sách thất bại.')
        throw error
      }
    },
    [fetchBooks, finishError, finishSuccess, startLoading],
  )

  const deleteBook = useCallback(
    async (bookId) => {
      startLoading()
      try {
        await libraryService.deleteBook(bookId)
        await fetchBooks()
        finishSuccess()
      } catch (error) {
        finishError(error instanceof Error ? error.message : 'Xóa sách thất bại.')
        throw error
      }
    },
    [fetchBooks, finishError, finishSuccess, startLoading],
  )

  const updateUser = useCallback(
    async (userId, payload) => {
      startLoading()
      try {
        await libraryService.updateUser({ id: userId, ...payload })
        await fetchUsersForAdmin()
        finishSuccess()
      } catch (error) {
        finishError(error instanceof Error ? error.message : 'Cập nhật người dùng thất bại.')
        throw error
      }
    },
    [fetchUsersForAdmin, finishError, finishSuccess, startLoading],
  )

  const deleteUser = useCallback(
    async (userId) => {
      startLoading()
      try {
        await libraryService.deleteUser({ id: userId })
        await fetchUsersForAdmin()
        finishSuccess()
      } catch (error) {
        finishError(error instanceof Error ? error.message : 'Xóa người dùng thất bại.')
        throw error
      }
    },
    [fetchUsersForAdmin, finishError, finishSuccess, startLoading],
  )

  const requestLoan = useCallback(
    async ({ bookId }) => {
      if (!auth) throw new Error('Vui lòng đăng nhập để mượn sách.')
      startLoading()
      try {
        await libraryService.createLoan({ userId: auth.id, bookId })
        await Promise.all([
          fetchBooks(),
          fetchLoans(),
          isAdmin ? fetchUsersForAdmin() : Promise.resolve(),
        ])
        finishSuccess()
      } catch (error) {
        finishError(error instanceof Error ? error.message : 'Đăng ký mượn sách thất bại.')
        throw error
      }
    },
    [
      auth,
      fetchBooks,
      fetchLoans,
      fetchUsersForAdmin,
      finishError,
      finishSuccess,
      isAdmin,
      startLoading,
    ],
  )

  const returnLoan = useCallback(
    async (loanId) => {
      startLoading()
      try {
        await libraryService.returnLoan({ loanId })
        await Promise.all([
          fetchBooks(),
          fetchLoans(),
          isAdmin ? fetchUsersForAdmin() : Promise.resolve(),
        ])
        finishSuccess()
      } catch (error) {
        finishError(error instanceof Error ? error.message : 'Trả sách thất bại.')
        throw error
      }
    },
    [fetchBooks, fetchLoans, fetchUsersForAdmin, finishError, finishSuccess, isAdmin, startLoading],
  )

  const resetData = useCallback(async () => {
    startLoading()
    try {
      await libraryService.reset()
      await loadInitialData()
      finishSuccess()
    } catch (error) {
      finishError(error instanceof Error ? error.message : 'Không thể reset dữ liệu.')
      throw error
    }
  }, [finishError, finishSuccess, loadInitialData, startLoading])

  const loansDetailed = useMemo(
    () => flattenLoans(loans, books, users, auth),
    [auth, books, loans, users],
  )

  return {
    auth,
    isAdmin,
    books,
    users,
    loans: loansDetailed,
    status,
    actions: {
      register,
      login,
      logout,
      saveBook,
      updateBook,
      deleteBook,
      requestLoan,
      returnLoan,
      resetData,
      updateUser,
      deleteUser,
      refresh: loadInitialData,
    },
  }
}
