const pdfFile = document.getElementById("pdfFile");
const fileName = document.getElementById("fileName");
const form = document.getElementById("pdfForm");

pdfFile.addEventListener("change", () => {
  fileName.textContent = pdfFile.files.length > 0
    ? `Selected: ${pdfFile.files[0].name}`
    : "No file selected";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (pdfFile.files.length === 0) {
    alert("Please select a PDF file first.");
    return;
  }

  const file = pdfFile.files[0];
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
});


