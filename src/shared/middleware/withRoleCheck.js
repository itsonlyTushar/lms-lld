import { ApiError } from "../utils/ApiError.js";

export function withRoleCheck(fn, allowedRoles) {
  return async function (user, ...args) {
    if (!user || !allowedRoles.includes(user.role)) {
      throw new ApiError(403, `Role "${user?.role}" is not permitted to perform this action`);
    }
    return fn(user, ...args);
  };
}
