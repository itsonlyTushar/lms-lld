import { ApiError } from "../../shared/utils/ApiError.js";

// USER BUSINESS LOGIC - HANDLES USER LOOKUPS AND LISTING
export class UserService {
  constructor(users) {
    this.users = users;
  }

  async getById(id) {
    const user = await this.users.findById(id);
    if (!user) throw new ApiError(404, "User not found");
    return user;
  }

  async list() {
    const all = await this.users.list();
    return all.map((user) => user.toPublicJSON());
  }
}
