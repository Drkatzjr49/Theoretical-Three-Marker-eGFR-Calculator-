"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("calculator-form");
  const message = document.getElementById("validation-message");
  const output = {
    combined: document.getElementById("combined-result"),
    cystatin: document.getElementById("cystatin-result"),
    sdma: document.getElementById("sdma-result"),
    category: document.getElementById("gfr-category"),
    status: document.getElementById("result-status"),
  };

  function clearResults() {
    output.combined.textContent = "—";
    output.cystatin.textContent = "—";
    output.sdma.textContent = "—";
    output.category.textContent = "—";
    output.status.textContent = "Enter values above.";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent = "";
    try {
      const results = window.EgfrCalculator.calculateEGFR({
        sdma: Number(form.elements.sdma.value),
        cystatinC: Number(form.elements.cystatin.value),
        age: Number(form.elements.age.value),
        sex: form.elements.sex.value,
      });
      output.combined.textContent = results.combinedEgfr.toFixed(1);
      output.cystatin.textContent = results.cystatinEgfr.toFixed(1);
      output.sdma.textContent = results.sdmaEgfr.toFixed(1);
      output.category.textContent = results.category;
      output.status.textContent = "Theoretical result; research use only.";
    } catch (error) {
      clearResults();
      message.textContent = error.message;
    }
  });

  form.addEventListener("reset", () => {
    message.textContent = "";
    clearResults();
  });
});
