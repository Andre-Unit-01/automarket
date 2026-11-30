import request from "supertest";
import { describe, expect, it } from "vitest";

import app from "../src/app.js";

describe("Unknown routes", () => {
  it("returns a JSON 404 response for an unknown URL", async () => {
    const response = await request(app)
      .get("/what-is-this-even")
      .set("Accept", "application/json");

    // Confirm the server returned HTTP 404.
    expect(response.status).toBe(404);

    // Confirm the response contains JSON.
    expect(response.headers["content-type"]).toContain("application/json");

    // Confirm the error message identifies the missing route.
    expect(response.body.message).toContain("Not Found");
  });
});

describe("GET /", () => {
  it("returns 404 because the Express server does not serve the React homepage", async () => {
    const response = await request(app)
      .get("/")
      .set("Accept", "application/json");

    expect(response.status).toBe(404);
  });
});
