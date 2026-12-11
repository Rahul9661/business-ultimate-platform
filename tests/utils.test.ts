import test from "node:test";
import assert from "node:assert/strict";
import { slugify, isObjectId } from "../lib/utils";
test("slugify makes URL-safe slugs", () => { assert.equal(slugify("  Hello, World! 2027 "), "hello-world-2027"); assert.equal(slugify("---A---"), "a"); });
test("slugify strips unsafe characters", () => { assert.equal(slugify("<script>x</script>"), "script-x-script"); });
test("isObjectId accepts only 24-char hex", () => { assert.ok(isObjectId("507f1f77bcf86cd799439011")); assert.ok(!isObjectId("507f1f77bcf86cd79943901")); assert.ok(!isObjectId("../../etc/passwd")); assert.ok(!isObjectId("{$ne:1}")); });
