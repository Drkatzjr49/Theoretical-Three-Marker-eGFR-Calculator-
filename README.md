# SDMA + Cystatin C Research eGFR Calculator

This repository contains an Apple Numbers-compatible Excel workbook and a
browser-based calculator that reproduce the supplied Version 4 reference.
The model is research-only and is not validated for clinical use.

## Files

- `sdma-cystatin-c-egfr-calculator.xlsx` — open in Apple Numbers or Excel.
  The workbook contains **Calculator**, **Prespecified Calibration**, and
  **Sources** sheets. Enter values in the yellow cells on the Calculator sheet.
- `index.html`, `styles.css`, `calculator.js`, and `app.js` — the web app. Open
  `index.html` in a modern browser; it does not require a server or network
  access.

## Model reproduced

- SDMA is entered in ng/mL and converted to µmol/L using a molecular mass of
  202.25 g/mol.
- The prespecified theoretical SDMA estimate is
  `33.882830 / SDMA (µmol/L)`. The fixed constant is the geometric mean of the
  three SDMA × measured-GFR calibration products shown in the reference:
  36.570, 34.875, and 30.500.
- Cystatin C eGFR uses the 2012 CKD-EPI cystatin C equation for adults, with
  cystatin C in mg/L, age in years, and the equation's female coefficient.
- The combined estimate is the 50:50 geometric mean of the SDMA and cystatin C
  estimates: `sqrt(SDMA eGFR × cystatin C eGFR)`.

The calculator requires age 18 or older and a sex selection of Male or Female
for the 2012 cystatin C equation. It reports the standard G1–G5 eGFR ranges for
reference only. eGFR category alone does not diagnose chronic kidney disease;
clinical assessment, albuminuria, and persistence over time matter.

**Important:** The SDMA estimate and combined estimate are theoretical and
unvalidated. Do not use any output to diagnose, treat, or make decisions about
health. The calculator does not estimate a creatinine-based or three-marker
equation.

## Validation

Run the calculator unit tests with:

```sh
node --test test/calculator.test.js
```
