import { libraryService } from '../../business/libraryService'

export const libraryApi = {
  get: libraryService.listBooks,
  post: libraryService.saveBook,
  put: libraryService.updateBook,
  delete: libraryService.deleteBook,
}
