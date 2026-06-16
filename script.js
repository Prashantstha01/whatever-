function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

function submitForm(event) {
  event.preventDefault();
  document.getElementById("formMessage").textContent =
    "Thank you! Your admission inquiry has been submitted.";
  event.target.reset();
}
