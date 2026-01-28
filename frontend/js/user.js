// ================= AUTH HEADER =================
function authHeader() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + token
  };
}

// ================= LOGOUT =================
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("cart");

  // user pages → index.html
  window.location.href = "../../index.html";
}
window.logout = logout;

// ================= DARK MODE =================
function toggleTheme() {
  document.body.classList.toggle("dark");

  const mode = document.body.classList.contains("dark")
    ? "dark"
    : "light";

  localStorage.setItem("theme", mode);
}
window.toggleTheme = toggleTheme;

// auto apply saved theme
(function applySavedTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
  }
})();

// ================= PRODUCTS (HOME PAGE) =================
async function loadProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  try {
    const res = await fetch(`${API_URL}/products`);
    const products = await res.json();

    grid.innerHTML = "";

    products.forEach(p => {
      const div = document.createElement("div");
      div.className = "product-card";
      div.innerHTML = `
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
        <button class="primary-btn"
          onclick="addToCart('${p._id}', '${p.name}', ${p.price})">
          Add to Cart
        </button>
      `;
      grid.appendChild(div);
    });
  } catch (err) {
    grid.innerHTML = "<p>Error loading products</p>";
  }
}

// ================= CART =================
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id, name, price) {
  const cart = getCart();
  cart.push({ id, name, price, qty: 1 });
  saveCart(cart);
  alert("Added to cart");
}
window.addToCart = addToCart;

// ================= LOAD CART (CART PAGE) =================
function loadCart() {
  const cartBox = document.getElementById("cartItems");
  const totalBox = document.getElementById("totalAmount");
  const itemsBox = document.getElementById("totalItems");

  if (!cartBox) return;

  const cart = getCart();
  let total = 0;

  cartBox.innerHTML = "";

  cart.forEach(item => {
    total += item.price * item.qty;
    cartBox.innerHTML += `
      <div>
        <p><b>${item.name}</b></p>
        <p>₹${item.price}</p>
      </div>
    `;
  });

  if (totalBox) totalBox.innerText = "₹" + total;
  if (itemsBox) itemsBox.innerText = cart.length;
}

// ================= PLACE ORDER =================
async function placeOrder() {
  const cart = getCart();
  if (!cart.length) {
    alert("Cart is empty");
    return;
  }

  const body = {
    products: cart.map(i => ({
      product: i.id,
      quantity: i.qty
    })),
    totalAmount: cart.reduce((s, i) => s + i.price * i.qty, 0)
  };

  try {
    const res = await fetch(`${API_URL}/orders/create`, {
      method: "POST",
      headers: authHeader(),
      body: JSON.stringify(body)
    });

    const data = await res.json();
    alert(data.message || "Order placed");

    if (res.ok) {
      localStorage.removeItem("cart");
      window.location.href = "orders.html";
    }
  } catch (err) {
    alert("Order failed");
  }
}
window.placeOrder = placeOrder;

// ================= LOAD ORDERS (ORDERS PAGE) =================
async function loadOrders() {
  const box = document.getElementById("orderList");
  if (!box) return;

  try {
    const res = await fetch(`${API_URL}/orders/my`, {
      headers: authHeader()
    });

    const orders = await res.json();
    box.innerHTML = "";

    if (!orders.length) {
      box.innerHTML = "<p>No orders found</p>";
      return;
    }

    orders.forEach(o => {
      box.innerHTML += `
        <div>
          <p><b>Amount:</b> ₹${o.totalAmount}</p>
          <p><b>Status:</b> ${o.status}</p>
        </div>
      `;
    });
  } catch (err) {
    box.innerHTML = "<p>Error loading orders</p>";
  }
}

// ================= PROFILE (PROFILE PAGE) =================
async function loadProfile() {
  const box = document.getElementById("profileBox");
  if (!box) return;

  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: authHeader()
    });

    const user = await res.json();
    box.innerHTML = `
      <p><b>Name:</b> ${user.name}</p>
      <p><b>Email:</b> ${user.email}</p>
      <p><b>Role:</b> ${user.role}</p>
    `;
  } catch (err) {
    box.innerHTML = "<p>Error loading profile</p>";
  }
}

// ================= AUTO PROTECT + PAGE-WISE LOAD =================
document.addEventListener("DOMContentLoaded", () => {

  // 🔒 login required for all user pages
  if (!localStorage.getItem("token")) {
    window.location.href = "../../index.html";
    return;
  }

  // 🧠 page-wise load
  loadProducts();
  loadCart();
  loadOrders();
  loadProfile();
});
