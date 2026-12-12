import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const M = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("a lever gives the ratio of its arms", () => {
  const l = M.lever(2, 0.5);
  close(l.mechanicalAdvantage, 4);
  close(l.velocityRatio, 4);
  close(M.lever(1.5, 0.5).mechanicalAdvantage, 3);
});

test("a ramp trades distance for effort", () => {
  close(M.incline(5, 1).velocityRatio, 5);
  close(M.incline(3, 1.5).velocityRatio, 2);
  assert.throws(() => M.incline(1, 2), /أكبر من طول المستوى/);
});

test("a pulley system counts the rope sections", () => {
  close(M.pulley(3).velocityRatio, 3);
  close(M.pulley(1).velocityRatio, 1);
  assert.throws(() => M.pulley(2.5), /رقم صحيح/);
});

test("the efficiency of a machine", () => {
  const e = M.efficiency(3, 5);
  close(e.fraction, 0.6);
  close(e.percent, 60);
  close(e.lost, 2);
  close(M.efficiency(5, 5).percent, 100);
  assert.throws(() => M.efficiency(6, 5), /أكبر من نسبة السرعات/);
});

test("the effort a load needs", () => {
  close(M.effortFor(300, 3, 0.6), 300 / 1.8);
  close(M.effortFor(200, 4, 1), 50);
  assert.throws(() => M.effortFor(300, 3, 0), /بين صفر وواحد/);
  assert.throws(() => M.effortFor(300, 3, 1.2), /بين صفر وواحد/);
});

test("work in and work out", () => {
  const w = M.work(50, 4, 180, 1);
  close(w.input, 200);
  close(w.output, 180);
  close(w.percent, 90);
  assert.throws(() => M.work(50, 4, 300, 1), /أكبر من الداخل/);
});

test("what is refused", () => {
  assert.throws(() => M.lever(0, 1), /ذراع القوة/);
  assert.throws(() => M.lever(1, 0), /ذراع الحمل/);
  assert.throws(() => M.pulley(0), /أجزاء الحبل/);
  assert.throws(() => M.efficiency(-1, 5), /سالبة/);
  assert.throws(() => M.efficiency(3, 0), /نسبة السرعات/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.SimpleMachines, "object");
  assert.equal(context.SimpleMachines.lever(2, 0.5).mechanicalAdvantage, 4);
});