import {
  DEV_API_ORIGIN,
  resolveApiConfig,
  validateApiOrigin,
} from "./apiOrigin";

describe("resolveApiConfig", () => {
  it("builds API and storage URLs from REACT_APP_API_ORIGIN", () => {
    expect(
      resolveApiConfig({
        NODE_ENV: "production",
        REACT_APP_API_ORIGIN: "https://api.example.com/",
      })
    ).toEqual({
      apiOrigin: "https://api.example.com",
      apiUrl: "https://api.example.com/api",
      storageUrl: "https://api.example.com/storage/images",
    });
  });

  it("falls back to the local Laravel server outside production", () => {
    expect(resolveApiConfig({ NODE_ENV: "development" }).apiUrl).toBe(
      `${DEV_API_ORIGIN}/api`
    );
    expect(resolveApiConfig({ NODE_ENV: "test" }).apiUrl).toBe(
      `${DEV_API_ORIGIN}/api`
    );
  });

  it("uses same-origin relative URLs in production when unset", () => {
    expect(resolveApiConfig({ NODE_ENV: "production" })).toEqual({
      apiOrigin: "",
      apiUrl: "/api",
      storageUrl: "/storage/images",
    });
  });
});

describe("validateApiOrigin", () => {
  it("accepts an unset origin and https origins", () => {
    expect(validateApiOrigin({})).toEqual([]);
    expect(
      validateApiOrigin({ REACT_APP_API_ORIGIN: "https://api.example.com:8443" })
    ).toEqual([]);
  });

  it("accepts plain http for local hosts", () => {
    expect(
      validateApiOrigin({ REACT_APP_API_ORIGIN: "http://127.0.0.1:8000" })
    ).toEqual([]);
    expect(
      validateApiOrigin({ REACT_APP_API_ORIGIN: "http://localhost:8000" })
    ).toEqual([]);
  });

  it("rejects plain http for remote hosts", () => {
    const errors = validateApiOrigin({
      REACT_APP_API_ORIGIN: "http://203.0.113.10:8000",
    });
    expect(errors).toHaveLength(1);
    expect(errors[0]).toMatch(/must use https/);
  });

  it("allows plain http for remote hosts only with an explicit opt-in", () => {
    expect(
      validateApiOrigin({
        REACT_APP_API_ORIGIN: "http://203.0.113.10:8000",
        REACT_APP_ALLOW_INSECURE_API: "true",
      })
    ).toEqual([]);
  });

  it("rejects values that are not a bare origin", () => {
    expect(validateApiOrigin({ REACT_APP_API_ORIGIN: "api.example.com" })[0]).toMatch(
      /absolute URL/
    );
    expect(
      validateApiOrigin({ REACT_APP_API_ORIGIN: "https://api.example.com/api" })[0]
    ).toMatch(/origin only/);
  });
});
