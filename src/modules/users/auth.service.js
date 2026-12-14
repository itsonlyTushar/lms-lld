import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserFactory } from "./factory.js";
import { ApiError } from "../../shared/utils/ApiError.js";
import { env } from "../../shared/config/env.js";

export class AuthService {
  constructor(users) {
    this.users = users;
  }

  async register({ name, email, password, role }) {
    const existing = await this.users.findByEmail(email);
    if (existing)
      throw new ApiError(
        409,
        "This Email already registered, Try adding different one",
      );

    const passwordHash = await bcrypt.hash(password, 10);
    const user = UserFactory.create(role, { name, email, passwordHash });
    const saved = await this.users.create(user);
    return { user: saved.toPublicJSON(), token: this.issueToken(saved) };
  }

  async login({ email, password }) {
    const user = await this.users.findByEmail(email);

    if (!user) throw new ApiError(401, "Invalid Password or Email");

    const valid = await bcrypt.compare(password, user.passwordHash);

    if (!valid) throw new ApiError(401, "Invalid Password or Email");

    return { user: user.toPublicJSON(), token: this.issueToken(user) };
  }

  issueToken(user) {
    return jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      env.jwtSecret,
      {
        expiresIn: env.jwtExpiresIn,
      },
    );
  }
}
