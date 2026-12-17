import { createServerFn } from "@tanstack/react-start";
import { parseIntakeEnvelope } from "./intake-envelope.server";

export const submitIntake = createServerFn({ method: "POST" })
  .inputValidator(parseIntakeEnvelope)
  .handler(async ({ data }) => {
    // Keep the service module lazy; a rejected request cannot create a pool.
    const [{ getRequestHeader }, { runIntakeRequest }] = await Promise.all([
      import("@tanstack/react-start/server"),
      import("./intake-request.server"),
    ]);
    return runIntakeRequest(data, {
      env: process.env,
      readHeader: (name) => getRequestHeader(name),
      createServices: async () => (await import("./services.server")).createIntakeServices(),
    });
  });
