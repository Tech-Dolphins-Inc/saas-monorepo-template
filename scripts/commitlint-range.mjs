import { execFileSync } from "node:child_process";

const base = process.env.COMMITLINT_BASE || "origin/main";
let range = process.env.COMMITLINT_RANGE;

if (!range) {
  try {
    execFileSync("git", ["rev-parse", "--verify", base], { stdio: "ignore" });
    range = `${base}..HEAD`;
  } catch {
    range = "HEAD~1..HEAD";
  }
}

execFileSync(
  "pnpm",
  [
    "exec",
    "commitlint",
    "--from",
    range.split("..")[0],
    "--to",
    range.split("..")[1] || "HEAD",
  ],
  {
    stdio: "inherit",
  },
);
