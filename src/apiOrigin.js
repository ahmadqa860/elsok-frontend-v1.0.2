const DEV_API_ORIGIN = "http://127.0.0.1:8000";
const LOCAL_HOSTNAMES = ["localhost", "127.0.0.1", "[::1]"];

function readOrigin(env) {
  return (env.REACT_APP_API_ORIGIN || "").trim().replace(/\/+$/, "");
}

function resolveApiConfig(env) {
  let origin = readOrigin(env);
  if (!origin && env.NODE_ENV !== "production") {
    origin = DEV_API_ORIGIN;
  }
  return {
    apiOrigin: origin,
    apiUrl: `${origin}/api`,
    storageUrl: `${origin}/storage/images`,
  };
}

function validateApiOrigin(env) {
  const origin = readOrigin(env);
  if (!origin) {
    return [];
  }

  let url;
  try {
    url = new URL(origin);
  } catch (e) {
    return [`REACT_APP_API_ORIGIN must be an absolute URL, got "${origin}".`];
  }

  const errors = [];
  if (url.pathname !== "/" || url.search || url.hash) {
    errors.push(
      `REACT_APP_API_ORIGIN must be an origin only (e.g. https://api.example.com), got "${origin}".`
    );
  }
  const isLocal = LOCAL_HOSTNAMES.includes(url.hostname);
  if (
    url.protocol !== "https:" &&
    !isLocal &&
    env.REACT_APP_ALLOW_INSECURE_API !== "true"
  ) {
    errors.push(
      `REACT_APP_API_ORIGIN must use https:// for non-local hosts, got "${origin}". ` +
        "Set REACT_APP_ALLOW_INSECURE_API=true only for trusted test environments."
    );
  }
  return errors;
}

module.exports = { DEV_API_ORIGIN, resolveApiConfig, validateApiOrigin };
