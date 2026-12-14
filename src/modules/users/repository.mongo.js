import { IUserRepository } from "./repository.js";
import { UserModel } from "../../models/user.model.js";
import { UserFactory } from "./factory.js";

function toDomain(doc) {
  if (!doc) return null;
  return UserFactory.create(doc.role, {
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    passwordHash: doc.passwordHash,
    enrolledCourseIds: doc.enrolledCourseIds?.map(String),
    ownedCourseIds: doc.ownedCourseIds?.map(String)
  });
}

// MONGODB IMPLEMENTATION OF USER REPOSITORY
export class MongoUserRepository extends IUserRepository {
  async create(user) {
    const doc = await UserModel.create({
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role
    });
    return toDomain(doc);
  }

  async findById(id) {
    const doc = await UserModel.findById(id);
    return toDomain(doc);
  }

  async findByEmail(email) {
    const doc = await UserModel.findOne({ email: email.toLowerCase() });
    return toDomain(doc);
  }

  async list() {
    const docs = await UserModel.find();
    return docs.map(toDomain);
  }

  async update(id, patch) {
    const doc = await UserModel.findByIdAndUpdate(id, patch, { new: true });
    return toDomain(doc);
  }
}
