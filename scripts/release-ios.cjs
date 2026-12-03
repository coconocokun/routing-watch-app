const { spawnSync } = require("node:child_process");
const { resolve } = require("node:path");

const args = process.argv.slice(2);
// pnpm versions differ in whether they forward the argument separator.
if (args[0] === "--") args.shift();

const result = spawnSync(
  process.execPath,
  ["scripts/run-ios.cjs", "--configuration", "Release", "--no-bundler", ...args],
  { cwd: resolve(__dirname, "../../ios_app"), stdio: "inherit" }
);

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
