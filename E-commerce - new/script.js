const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
  });
}

if (close) {
  close.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}

function goToShop() {
  window.location.href = "shop.html";
}

function onSubmit() {
  const emailField = document.getElementById("emailInput");
  const email = emailField.value;

  if (email.includes("@") && email.includes(".")) {
    alert("Email submitted successfully!");
    emailField.value = "";
  } else {
    alert("Please enter a valid email address.");
  }
}

// Enhance inter-page product selection and cart storage

const proElements = document.querySelectorAll(".pro");
const cartButtons = document.querySelectorAll(".pro .cart");

// Task 1: Send product data to sproduct.html
proElements.forEach((pro, index) => {
  const cartBtn = pro.querySelector(".cart");
  const img = pro.querySelector("img").src;
  const brand = pro.querySelector(".des span").innerText;
  const name = pro.querySelector(".des h5").innerText;
  const price = pro.querySelector(".des h4").innerText;

  const productData = { img, brand, name, price };

  // Clicking the product frame
  pro.addEventListener("click", (e) => {
    if (!e.target.classList.contains("cart")) {
      localStorage.setItem("selectedProduct", JSON.stringify(productData));
      window.location.href = "sproduct.html";
    }
  });

  //Clicking cart icon adds to cart directly
  cartBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ ...productData, quantity: 1 });
    alert("Product added to cart ✅");
  });
});

// Task 2 & 4: On sproduct.html load product details
if (window.location.pathname.includes("sproduct.html")) {
  const selected = JSON.parse(localStorage.getItem("selectedProduct"));

  if (selected) {
    document.querySelector("#mainImg").src = selected.img;
    document.querySelector(".single-pro-details h4").innerText = selected.name;
    document.querySelector(".single-pro-details h2").innerText = selected.price;
    document.querySelector(".single-pro-details h3").innerText = selected.brand;
  }

  // Prevent 0 or negative quantity
  const qtyInput = document.querySelector("input[type='number']");
  qtyInput.addEventListener("input", () => {
    if (qtyInput.value <= 0) {
      qtyInput.value = 1;
    }
  });

  // Add to cart from single product page
  const addBtn = document.querySelector("button.normal");
  addBtn.addEventListener("click", () => {
    if (selected) {
      const quantity = parseInt(qtyInput.value);
      addToCart({ ...selected, quantity });
      alert("Added to cart ✅");
    }
  });
}

// Show cart on cart.html with static quantity
if (window.location.pathname.includes("cart.html")) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const tbody = document.querySelector("tbody");
  const subtotalEl = document.getElementById("cart-subtotal");
  const totalEl = document.getElementById("cart-total");
  let total = 0;

  tbody.innerHTML = "";

  cart.forEach((item, i) => {
    const price =
      typeof item.price === "string"
        ? Number(item.price.replace("$", ""))
        : Number(item.price);
    const quantity = item.quantity || 1;
    const subtotal = price * quantity;

    total += subtotal;

    const row = `
      <tr>
        <td><a href="" onclick="removeItem(${i})"><i class="far fa-times-circle"></i></a></td>
        <td><img src="${item.img}" alt="product" /></td>
        <td>${item.name}</td>
        <td>$${price}</td>
        <td>${quantity}</td>
        <td>$${subtotal}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });

  subtotalEl.innerText = `$${total}`;
  totalEl.innerText = total;
}

// Add to cart and store in localStorage
function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find((p) => p.name === product.name);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + (product.quantity || 1);
  } else {
    cart.push({ ...product, quantity: product.quantity || 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Remove cart item
function removeItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart"));
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}
window.removeItem = removeItem;
