var cartItems = new Map();
var cartCountEl = document.getElementById("cart-count");
var cartListEl = document.getElementById("cart-items");
var cartEmptyEl = document.getElementById("cart-empty");
var cartDialog = document.getElementById("cart-dialog");

document.getElementById("cart-toggle").addEventListener("click", function () {
  cartDialog.showModal();
});

document.querySelector(".cart-close").addEventListener("click", function () {
  cartDialog.close();
});

document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    var productCard = button.closest(".product-card");
    var productName = productCard.querySelector("h3").textContent;
    var productPrice = productCard.querySelector(".price").textContent;
    var item = cartItems.get(productName);
    if (item) {
      item.quantity++;
    } else {
      cartItems.set(productName, {
        name: productName,
        price: productPrice,
        quantity: 1
      });
    }
    renderCart();
    button.textContent = "Added \u2713";
    button.classList.add("added");
    setTimeout(function () {
      button.textContent = "Add to Cart";
      button.classList.remove("added");
    }, 1500);
  });
});

function renderCart() {
  cartListEl.replaceChildren();
  var cartCount = 0;

  cartItems.forEach(function (item, productName) {
    cartCount += item.quantity;
    var listItem = document.createElement("li");
    var itemText = document.createElement("span");
    itemText.textContent = item.name + " — " + item.price;

    var quantityControls = document.createElement("div");
    quantityControls.className = "cart-quantity";

    var decreaseButton = document.createElement("button");
    decreaseButton.type = "button";
    decreaseButton.textContent = "−";
    decreaseButton.setAttribute("aria-label", "Decrease quantity of " + item.name);
    decreaseButton.addEventListener("click", function () {
      item.quantity--;
      if (item.quantity === 0) {
        cartItems.delete(productName);
      }
      renderCart();
    });

    var quantity = document.createElement("span");
    quantity.textContent = item.quantity;
    quantity.setAttribute("aria-label", "Quantity");

    var increaseButton = document.createElement("button");
    increaseButton.type = "button";
    increaseButton.textContent = "+";
    increaseButton.setAttribute("aria-label", "Increase quantity of " + item.name);
    increaseButton.addEventListener("click", function () {
      item.quantity++;
      renderCart();
    });

    quantityControls.append(decreaseButton, quantity, increaseButton);
    listItem.append(itemText, quantityControls);
    cartListEl.appendChild(listItem);
  });

  cartCountEl.textContent = cartCount;
  cartEmptyEl.hidden = cartItems.size > 0;
}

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
