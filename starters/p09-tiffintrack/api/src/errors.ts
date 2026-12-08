// An error with an HTTP status. Throw it from a route, for example
// throw new HttpError(404, "Order not found"), and the error handler in
// app.ts answers with that status and { error: message }.

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
