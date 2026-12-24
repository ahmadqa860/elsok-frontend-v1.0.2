import { resolveApiConfig } from "./apiOrigin";

export const { apiUrl, storageUrl } = resolveApiConfig(process.env);
