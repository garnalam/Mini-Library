import { UsersRepository } from './UsersRepository.js'

export class UsersService {
  constructor() {
    this.repo = new UsersRepository()
  }

  async list() {
    return this.repo.list()
  }

  async update(payload) {
    const user = await this.repo.update(payload)
    return { user }
  }

  async remove(payload) {
    await this.repo.remove(payload.id)
    return { success: true }
  }
}
