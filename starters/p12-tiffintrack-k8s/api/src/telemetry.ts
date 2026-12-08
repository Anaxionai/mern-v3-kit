// OpenTelemetry for the API (task 25). The API image loads this file before the app:
//   CMD ["node", "--import", "./api/src/telemetry.ts", "api/src/server.ts"]
// Step 1 installs the packages. Then remove the // in front of the imports and write the SDK.

// import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node"; // TODO(task 25)
// import { NodeSDK } from "@opentelemetry/sdk-node"; // TODO(task 25)
// import { ConsoleSpanExporter } from "@opentelemetry/sdk-trace"; // TODO(task 25)

// TODO(task 25): a NodeSDK with
//   - serviceName: "tiffintrack-api",
//   - traceExporter: new ConsoleSpanExporter() (spans go to the pod's log),
//   - instrumentations: [getNodeAutoInstrumentations({...})] with
//     "@opentelemetry/instrumentation-fs" turned off, and the HTTP instrumentation's
//     ignoreIncomingRequestHook skipping /healthz, /readyz and /metrics,
// then sdk.start().

export {};
