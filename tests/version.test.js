const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

test("keeps the release version consistent across project files", () => {
  const releaseVersion = fs.readFileSync(path.join(root, "VERSION"), "utf8").trim();
  const packageVersion = require("../package.json").version;
  const context = { self: {} };

  vm.runInNewContext(fs.readFileSync(path.join(root, "MasterOfKeyboard/version.js"), "utf8"), context);

  assert.match(releaseVersion, /^\d+\.\d+\.\d+$/);
  assert.equal(packageVersion, releaseVersion);
  assert.equal(context.self.MOK_VERSION.number, releaseVersion);
});
