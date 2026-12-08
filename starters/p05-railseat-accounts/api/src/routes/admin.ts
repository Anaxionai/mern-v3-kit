// Admin routes: only the admin role may use them. Mount it below the
// app.use(currentUser) line in src/app.ts (STARTER.md, task 11).

import { Router } from "express";

export const adminRouter = Router();

// TODO(task 11): guard every /admin path with requireRole("admin"):
//   adminRouter.use("/admin", requireRole("admin"));
//   Give use() the "/admin" path: a path-less use() would guard every route
//   mounted after this router.

/** GET /admin/users: every user's { id, email, role }, never a password hash. */
adminRouter.get("/admin/users", async (req, res) => {
  throw new Error("TODO(task 11): write GET /admin/users");
});

/**
 * PATCH /admin/users/:userId/role { role }: change one user's role (passenger,
 * agent or admin) with a Zod schema. An unknown user: NotFound (404).
 * TODO(task 14): log role_changed.
 */
adminRouter.patch("/admin/users/:userId/role", async (req, res) => {
  throw new Error("TODO(task 11): write PATCH /admin/users/:userId/role");
});
