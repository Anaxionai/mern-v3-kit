// Load test for Shortly's redirects (task 23). You write the test itself.
//
// Run it from shortly/, on the stack's network, so k6 reaches the API at http://api:3000
// (the image tag is in the kit's VERSIONS.md):
//   docker run --rm -i --network shortly_default grafana/k6:<tag> run - < k6/redirects.js
// Change the rate with -e after `run`, for example: ... run -e RATE=500 - < k6/redirects.js
import http from "k6/http";
import { check } from "k6";

export const options = {
  // TODO(task 23): one constant-arrival-rate scenario: rate from __ENV.RATE (default 1000),
  //   timeUnit "1s", duration "30s", preAllocatedVUs 50 and maxVUs 300.
  // TODO(task 23): maxRedirects: 0, so k6 times your 302 and never visits the target.
  // TODO(task 23): summaryTrendStats ["avg", "med", "p(95)", "p(99)", "max"].
};

export default function () {
  // TODO(task 23): request http://api:3000/ plus a random seeded code (t000001 to t001000),
  //   then check() that the status is 302.
}
