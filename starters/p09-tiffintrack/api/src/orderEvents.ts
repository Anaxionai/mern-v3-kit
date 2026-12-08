// Order status changes, pushed from a MongoDB change stream.

/** How a status change leaves the API: publish(channel, text), for example to Redis. */
export type Publish = (channel: string, text: string) => unknown;

/**
 * Open a change stream on orders, filtered to updates that change status, and
 * publish each change as JSON { type: "status", order_id, status, at } to the
 * channel order:<id>. Return the stream, so a test can close it.
 * TODO(task 11): write it with Order.watch([...]). Check
 *   change.operationType === "update" before reading change.updateDescription.
 *   A test should wait for the stream's "ready" event before it changes an order.
 */
export function watchOrders(publish: Publish) {
  throw new Error("TODO(task 11): write watchOrders");
}
