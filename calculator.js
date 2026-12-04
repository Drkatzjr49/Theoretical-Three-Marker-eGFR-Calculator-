(function (root) {
  "use strict";

  const SDMA_MOLECULAR_MASS = 202.25;
  const SDMA_K = 33.88283;

  function gfrCategory(egfr) {
    if (!Number.isFinite(egfr) || egfr < 0) return null;
    if (egfr >= 90) return "G1";
    if (egfr >= 60) return "G2";
    if (egfr >= 45) return "G3a";
    if (egfr >= 30) return "G3b";
    if (egfr >= 15) return "G4";
    return "G5";
  }

  function calculateEGFR({ sdma, cystatinC, age, sex }) {
    if (![sdma, cystatinC, age].every(Number.isFinite)) {
      throw new TypeError("Enter numeric values for SDMA, cystatin C, and age.");
    }
    if (sdma <= 0) throw new RangeError("SDMA must be greater than zero.");
    if (cystatinC <= 0) throw new RangeError("Cystatin C must be greater than zero.");
    if (!Number.isInteger(age) || age < 18 || age > 120) {
      throw new RangeError("Age must be a whole number from 18 to 120.");
    }
    if (sex !== "Male" && sex !== "Female") {
      throw new RangeError("Select Male or Female for the 2012 equation.");
    }

    const sdmaMicromol = sdma / SDMA_MOLECULAR_MASS;
    const sdmaEgfr = SDMA_K / sdmaMicromol;
    const cystatinRatio = cystatinC / 0.8;
    const cystatinEgfr =
      133 *
      Math.min(cystatinRatio, 1) ** -0.499 *
      Math.max(cystatinRatio, 1) ** -1.328 *
      0.996 ** age *
      (sex === "Female" ? 0.932 : 1);
    const combinedEgfr = Math.sqrt(sdmaEgfr * cystatinEgfr);

    return {
      sdmaMicromol,
      sdmaEgfr,
      cystatinEgfr,
      combinedEgfr,
      category: gfrCategory(combinedEgfr),
    };
  }

  const api = { calculateEGFR, gfrCategory };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.EgfrCalculator = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
