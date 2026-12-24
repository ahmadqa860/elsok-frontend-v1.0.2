process.env.NODE_ENV = "production";
require("react-scripts/config/env");

const { resolveApiConfig, validateApiOrigin } = require("../src/apiOrigin");

const errors = validateApiOrigin(process.env);
if (errors.length) {
  errors.forEach((error) => console.error(`Error: ${error}`));
  process.exit(1);
}

const { apiUrl, storageUrl } = resolveApiConfig(process.env);
console.log(`API URL: ${apiUrl}`);
console.log(`Storage URL: ${storageUrl}`);
