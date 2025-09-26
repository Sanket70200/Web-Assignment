// Form submission handler
document.getElementById("caseForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const submitBtn = this.querySelector("button");
  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";

  // Simulate form processing
  setTimeout(() => {
    // Show inline confirmation
    const msg = document.createElement("p");
    msg.textContent = "✅ Thank you! Your request has been submitted.";
    msg.style.color = "#28a745";
    msg.style.fontWeight = "bold";
    msg.style.marginTop = "10px";
    this.appendChild(msg);

    this.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = "SUBMIT";

    // Remove message after 3 seconds
    setTimeout(() => msg.remove(), 3000);
  }, 1000);
});
