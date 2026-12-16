import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../src/services/auth.service.js", () => ({
  InvalidCredentialsError: class InvalidCredentialsError extends Error {},
  login: vi.fn(),
  registerCustomer: vi.fn(),
}));

import { app } from "../src/app.js";
import {
  InvalidCredentialsError,
  login,
} from "../src/services/auth.service.js";

const mockedLogin = vi.mocked(login);

describe("login error responses", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("returns 401 for invalid credentials", async () => {
    mockedLogin.mockRejectedValueOnce(new InvalidCredentialsError());

    const response = await request(app).post("/api/v1/auth/login").send({
      email: "customer@example.com",
      password: "wrong-password",
    });

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("INVALID_CREDENTIALS");
  });

  it("surfaces operational failures as 500 instead of 401", async () => {
    mockedLogin.mockRejectedValueOnce(new Error("database unavailable"));

    const response = await request(app).post("/api/v1/auth/login").send({
      email: "customer@example.com",
      password: "password",
    });

    expect(response.status).toBe(500);
    expect(response.body.error.code).toBe("INTERNAL_ERROR");
  });
});
