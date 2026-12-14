let counter = 0;

export class FakeUserRepository {
  #users = new Map();

  async create(user) {
    user.id = String(++counter);
    this.#users.set(user.id, user);
    return user;
  }

  async findById(id) {
    return this.#users.get(String(id)) || null;
  }

  async findByEmail(email) {
    return [...this.#users.values()].find((u) => u.email === email) || null;
  }

  async list() {
    return [...this.#users.values()];
  }

  async update(id, patch) {
    const user = this.#users.get(String(id));
    if (!user) return null;
    if (patch.$addToSet) {
      for (const [key, value] of Object.entries(patch.$addToSet)) {
        user[key] = user[key] || [];
        if (!user[key].includes(value)) user[key].push(value);
      }
    } else {
      Object.assign(user, patch);
    }
    return user;
  }
}
