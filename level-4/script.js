var cartCount = 0;
var cartCountEl = document.getElementById("cart-count");

document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    cartCount++;
    cartCountEl.textContent = cartCount;
    button.textContent = "Added \u2713";
    button.classList.add("added");
    setTimeout(function () {
      button.textContent = "Add to Cart";
      button.classList.remove("added");
    }, 1500);
  });
});

document.querySelectorAll(".toggle-details").forEach(function (button) {
  button.addEventListener("click", function () {
    var details = button.nextElementSibling;
    var isHidden = details.classList.toggle("hidden");
    button.textContent = isHidden ? "Show Details" : "Hide Details";
  });
});

var form = document.getElementById("contact-form");
var formStatus = document.getElementById("form-status");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  var name = form.elements["name"].value.trim();
  var email = form.elements["email"].value.trim();
  var message = form.elements["message"].value.trim();
  if (name === "" || email === "" || message === "") {
    formStatus.textContent = "Please fill in all the fields.";
    formStatus.className = "error";
    return;
  }
  formStatus.textContent = "Thank you, " + name + "! Your message has been sent.";
  formStatus.className = "";
  form.reset();
});
