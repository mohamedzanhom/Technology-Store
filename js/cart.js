
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  let countEl = document.getElementById("cart-count");
  if (countEl) {
    countEl.innerText = cart.length;
  }
}

function initAddToCartButtons() {
  const buttons = document.querySelectorAll(".add-to-cart");
  if (!buttons) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      let productCard = btn.closest(".product-card");

      let product = {
        name: productCard.querySelector(".myHeading").innerText,
        price: productCard.querySelector(".price").innerText,
        img: productCard.querySelector("img").src,
      };

      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
    });
  });
}

function renderCart() {
  const cartContainer = document.getElementById("cart-container");
  if (!cartContainer) return;

  cartContainer.innerHTML = "";
  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
    return;
  }

  cart.forEach((item, index) => {
    cartContainer.innerHTML += `
      <div class="col-md-4">
        <div class="card p-3">
          <img src="${item.img}" class="card-img-top" alt="${item.name}">
          <div class="card-body">
            <h5 class="card-title">${item.name}</h5>
            <p class="card-text">Price: ${item.price}</p>
            <button class="btn btn-danger" onclick="removeItem(${index})">Remove</button>
          </div>
        </div>
      </div>
    `;
  });
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function clearCart() {
  localStorage.removeItem("cart");
  cart = [];
  renderCart();
  updateCartCount();
}

const clearBtn = document.getElementById("clearCart");
if (clearBtn) {
  clearBtn.addEventListener("click", clearCart);
}

updateCartCount();
initAddToCartButtons();
renderCart();
