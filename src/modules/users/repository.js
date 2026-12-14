// USERS REPO INTERFACE
export class IUserRepository {
  async create(user) {
    throw new Error("not implemented");
  }
  async findById(id) {
    throw new Error("not implemented");
  }
  async findByEmail(email) {
    throw new Error("not implemented");
  }
  async list() {
    throw new Error("not implemented");
  }
  async update(id, patch) {
    throw new Error("not implemented");
  }
}
