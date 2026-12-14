// ABSTRACT USER BASE CLASS DEFINED SHARED FIELDS, PERMISSIONS, PUBLIC SERIALIZATION
export class User {
  #passwordHash;

  constructor({ id, name, email, passwordHash }) {
    if (new.target === User) {
      throw new Error("User is abstract; instantiate a subclass instead");
    }
    this.id = id;
    this.name = name;
    this.email = email;
    this.#passwordHash = passwordHash;
  }

  get passwordHash() {
    return this.#passwordHash;
  }

  get role() {
    throw new Error("role getter must be implemented by subclass");
  }

  permissions() {
    throw new Error("permissions() must be implemented by subclass");
  }

  can(permission) {
    return this.permissions().includes(permission);
  }

  toPublicJSON() {
    return { id: this.id, name: this.name, email: this.email, role: this.role };
  }
}
