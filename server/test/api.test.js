import request from "supertest";
import { describe, expect, it } from "vitest";

import app from "../src/app.js";

describe("GET /api/v1/health", () => {
  it("returns the API health information", async () => {
    const response = await request(app)
      .get("/api/v1/health")
      .set("Accept", "application/json");

    // Confirm the server returned HTTP 200.
    expect(response.status).toBe(200);

    // Confirm the response contains JSON.
    expect(response.headers["content-type"]).toContain("application/json");

    // Confirm the health response contains the expected information.
    expect(response.body.status).toBe("ok");
    expect(response.body.message).toBe("Automarket API is running");

    // Confirm the timestamp is a valid date.
    expect(Number.isNaN(Date.parse(response.body.timestamp))).toBe(false);
  });
});
