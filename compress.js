const compressInput = document.getElementById("compressFile");
const compressStatus = document.getElementById("compressStatus");
const compressForm = document.getElementById("compressForm");

compressInput.addEventListener("change", () => {
  compressStatus.textContent = compressInput.files.length > 0
    ? `Selected: ${compressInput.files[0].name}`
    : "No file selected";
});

compressForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (compressInput.files.length === 0) {
    alert("Please choose a PDF file to compress.");
    return;
  }

  const file = compressInput.files[0];
  // Simulated "compression" - actually just downloads the same file
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = `compressed-${file.name}`;
  link.click();
});
