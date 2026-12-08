// One row per security event (task 14). Mongoose names the collection `securityevents`.
// Never store a password or a token here.

import { model, Schema } from "mongoose";

const securityEventSchema = new Schema({
  // TODO(task 14): event (text: login_ok, login_failed, account_locked,
  //   password_reset, role_changed, google_login), user (an ObjectId with ref
  //   "User"), email, ip and createdAt (default Date.now).
});

export const SecurityEvent = model("SecurityEvent", securityEventSchema);
