import { jest } from "@jest/globals";
import { withRoleCheck } from "../../src/shared/middleware/withRoleCheck.js";
import { ApiError } from "../../src/shared/utils/ApiError.js";

describe("withRoleCheck (Decorator)", () => {
  test("calls through when the role is allowed", async () => {
    const fn = jest.fn().mockResolvedValue("ok");
    const guarded = withRoleCheck(fn, ["instructor"]);

    const result = await guarded({ id: "1", role: "instructor" }, "arg1");
    expect(result).toBe("ok");
    expect(fn).toHaveBeenCalledWith({ id: "1", role: "instructor" }, "arg1");
  });

  test("rejects a disallowed role without calling the wrapped function", async () => {
    const fn = jest.fn();
    const guarded = withRoleCheck(fn, ["instructor"]);

    await expect(guarded({ id: "2", role: "student" })).rejects.toThrow(ApiError);
    expect(fn).not.toHaveBeenCalled();
  });
});
