// k6: time one endpoint (task 8). From railseat/ (the image tag is in the kit's VERSIONS.md):
//   docker run --rm -i grafana/k6:<tag> run -e URL="http://host.docker.internal:3000/..." -e TOKEN="$TOKEN" - < perf/endpoint.js
import http from "k6/http";
import { check } from "k6";

// The same settings for every endpoint, so the numbers compare.
export const options = { vus: 10, duration: "20s" };

export default function () {
  // TODO(task 8): GET __ENV.URL. When __ENV.TOKEN is set, send the header
  //   Authorization: Bearer <token>. check() that the status is 200.
  throw new Error("TODO(task 8): write the request");
}
