// Entry point the MCP clients start (see .mcp.json and .cursor/mcp.json).
//
// It installs the server's dependencies when they are missing, then hands over
// to server.mjs. A fresh clone — and every fresh cloud-session container, which
// clones the repository from scratch — has no node_modules, so server.mjs dies
// on its first import and the client reports only "connection closed". Doing
// the install here keeps the server working with no manual step.
import { spawnSync } from "child_process";
import { existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const here = dirname(fileURLToPath(import.meta.url));

if (!existsSync(join(here, "node_modules", "@modelcontextprotocol", "sdk"))) {
  process.stderr.write("tuxcare-docs: installing dependencies...\n");
  // stdout is the MCP transport, so npm's own output goes to stderr (fd 2).
  // shell on Windows: since Node 18.20.2 / 20.12.2 a .cmd file cannot be
  // spawned without it (EINVAL). The arguments below are fixed, so there is
  // nothing for the shell to interpret.
  const npm = spawnSync(
    process.platform === "win32" ? "npm.cmd" : "npm",
    ["install", "--no-audit", "--no-fund", "--loglevel=error"],
    { cwd: here, stdio: ["ignore", 2, 2], shell: process.platform === "win32" },
  );
  if (npm.status !== 0) {
    process.stderr.write(
      "tuxcare-docs: npm install failed; run it by hand in mcp-docs-server/\n",
    );
    process.exit(1);
  }
}

await import("./server.mjs");
