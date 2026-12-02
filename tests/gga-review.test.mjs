import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

const root = process.cwd();
const read = (path) => readFileSync(resolve(root, path), "utf8");

test("GGA keeps strict review and uses a tool-free primary OpenCode reviewer", () => {
  const config = read(".gga");
  const agent = read(".opencode/agents/gga-reviewer.md");
  const packageJson = JSON.parse(read("package.json"));

  assert.match(config, /^PROVIDER="opencode"$/m);
  const filePatterns =
    config.match(/^FILE_PATTERNS="([^"]+)"$/m)?.[1].split(",") ?? [];
  assert.ok(filePatterns.includes("*.astro"));
  assert.ok(filePatterns.includes("*.mjs"));
  assert.match(config, /^RULES_FILE="AGENTS.md"$/m);
  assert.match(config, /^STRICT_MODE="true"$/m);
  assert.match(config, /^OPENCODE_AGENT="gga-reviewer"$/m);
  assert.match(agent, /^mode: primary$/m);
  assert.match(agent, /action: "\*"\s*\n\s*resource: "\*"\s*\n\s*effect: deny/);
  assert.match(agent, /first line.*STATUS: PASSED.*STATUS: FAILED/i);
  assert.match(packageJson.scripts["test:ci"], /node tests\/gga-review\.test\.mjs/);
});

test("the rules read by GGA include narrowly scoped owner approval", () => {
  const rules = read("AGENTS.md");

  assert.match(rules, /site owner explicitly approved the existing SISBÉN and WhatsApp operational descriptions as written/i);
  assert.match(rules, /https:\/\/www\.linkedin\.com\/in\/edwd3v\//);
  assert.match(rules, /GitHub.*https:\/\/github\.com\/Edwd3v.*unchanged/i);
  assert.match(rules, /Newmann.*OpenClaw.*Termux.*Android.*Telegram.*approved/i);
  assert.match(rules, /new (?:public )?links.*require explicit review/i);
});
