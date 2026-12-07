const { execFileSync } = require("node:child_process");
const path = require("node:path");

// Let Docker install dependencies first and run generation in an explicit layer.
// This prevents npm's dependency postinstall and our root postinstall from
// racing or failing when a database URL is not configured during image build.
if (process.env.PRISMA_SKIP_POSTINSTALL_GENERATE === "1") {
  process.exit(0);
}

const env = { ...process.env };
env.DATABASE_URL ||= "postgresql://postgres:postgres@localhost:5432/build?schema=public";
const cli = require.resolve("prisma");
execFileSync(process.execPath, [cli, "generate"], { stdio: "inherit", env, cwd: path.resolve(__dirname, "..") });

