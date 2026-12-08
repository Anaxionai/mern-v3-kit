// One row per MockPay event handled (task 11). Collection `webhookevents`.

import { model, Schema } from "mongoose";

const webhookEventSchema = new Schema({
  // TODO(task 11): eventId (unique: a repeat of an event cannot be saved twice),
  //   type and receivedAt (default Date.now).
});

export const WebhookEvent = model("WebhookEvent", webhookEventSchema);
