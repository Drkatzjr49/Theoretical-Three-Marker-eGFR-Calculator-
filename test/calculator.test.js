"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateEGFR, gfrCategory } = require("../calculator.js");

test("calculates component and geometric-mean estimates from valid inputs", () => {
  const result = calculateEGFR({
    sdma: 74.8,
    cystatinC: 1,
    age: 50,
    sex: "Male",
  });

  assert.ok(Math.abs(result.sdmaMicromol - 0.36983931) < 1e-7);
  assert.ok(Math.abs(result.sdmaEgfr - 91.615) < 0.01);
  assert.ok(Math.abs(result.cystatinEgfr - 80.9323) < 0.001);
  assert.ok(Math.abs(result.combinedEgfr - Math.sqrt(result.sdmaEgfr * result.cystatinEgfr)) < 1e-12);
  assert.equal(result.category, "G2");
});

test("applies the female coefficient in the cystatin C equation", () => {
  const male = calculateEGFR({ sdma: 75, cystatinC: 1, age: 50, sex: "Male" });
  const female = calculateEGFR({ sdma: 75, cystatinC: 1, age: 50, sex: "Female" });

  assert.ok(Math.abs(female.cystatinEgfr / male.cystatinEgfr - 0.932) < 1e-12);
});

test("rejects invalid measurements and unsupported age/sex inputs", () => {
  const valid = { sdma: 75, cystatinC: 1, age: 50, sex: "Male" };
  for (const input of [
    { ...valid, sdma: 0 },
    { ...valid, cystatinC: -1 },
    { ...valid, age: 17 },
    { ...valid, age: 50.5 },
    { ...valid, sex: "" },
  ]) {
    assert.throws(() => calculateEGFR(input));
  }
});

test("maps the standard GFR thresholds to categories", () => {
  assert.equal(gfrCategory(90), "G1");
  assert.equal(gfrCategory(60), "G2");
  assert.equal(gfrCategory(45), "G3a");
  assert.equal(gfrCategory(30), "G3b");
  assert.equal(gfrCategory(15), "G4");
  assert.equal(gfrCategory(14.9), "G5");
});
