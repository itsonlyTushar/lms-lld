import { asyncHandler } from "../../shared/utils/asyncHandler.js";

export function notificationController(notificationService) {
  return {
    listMine: asyncHandler(async (req, res) => {
      const notifications = await notificationService.listForUser(req.user.id);
      res.json(notifications);
    })
  };
}
