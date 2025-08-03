const mergeInput = document.getElementById("mergeFiles");
const mergeStatus = document.getElementById("mergeStatus");
const mergeForm = document.getElementById("mergeForm");

mergeInput.addEventListener("change", () => {
  const count = mergeInput.files.length;
  mergeStatus.textContent = count > 0 ? `${count} file(s) selected` : "No files selected";
});

mergeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const files = mergeInput.files;
  if (files.length < 2) {
    alert("Please select at least 2 PDF files to merge.");
    return;
  }

  const zip = new JSZip();
  for (let i = 0; i < files.length; i++) {
    zip.file(files[i].name, files[i]);
  }

  zip.generateAsync({ type: "blob" }).then(function(content) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(content);
    a.download = "merged_pdfs.zip"; 
    a.click();
  });
});
