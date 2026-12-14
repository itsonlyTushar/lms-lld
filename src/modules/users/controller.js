import { asyncHandler } from "../../shared/utils/asyncHandler.js";

export function userController(userService) {
  return {
    me: asyncHandler(async (req, res) => {
      const user = await userService.getById(req.user.id);
      res.json(user.toPublicJSON());
    }),

    list: asyncHandler(async (req, res) => {
      const users = await userService.list();
      res.json(users);
    })
  };
}
