import { siteUrl } from "./contact";
import { tools } from "./agent-tools";

export const protocolVersion = "2025-11-25";
export const serverInfo = {
  name: "unexgen",
  title: "Unexgen Technology",
  version: "1.0.0",
};
export const capabilities = { tools: { listChanged: false } };
export const definitions = tools.map(({ name, description, inputSchema }) => ({
  name,
  description,
  inputSchema,
  annotations: { readOnlyHint: true, openWorldHint: false },
}));
const endpoint = siteUrl + "/mcp";
export const card = {
  version: "1.0",
  name: serverInfo.name,
  serverInfo,
  protocolVersion,
  description:
    "Read-only solar estimates and sustainability services from Unexgen Technology.",
  endpoint,
  transport: { type: "streamable-http", endpoint },
  capabilities,
  authentication: { required: false },
  tools: definitions,
};
