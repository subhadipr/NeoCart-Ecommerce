/* =====================================================
   AUTH HEADER
===================================================== */
function authHeader() {
  const token = localStorage.getItem("token");
  return {
    "Authorization": "Bearer " + token
  };
}

/* =====================================================
   ADMIN – ADD PRODUCT (WITH IMAGE)
===================================================== */
const productForm = document.getElementById("productForm");

if (productForm) {
  productForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name.value);
    formData.append("price", price.value);
    formData.append("description", description.value);

    if (image.files.length > 0) {
      formData.append("image", image.files[0]);
    }

    try {
      const res = await fetch(`${API_URL}/products/add`, {
        method: "POST",
        headers: authHeader(), // ❌ no content-type here
        body: formData
      });

      const data = await res.json();
      alert(data.message || "Product added");

      if (res.ok) {
        productForm.reset();
        loadAdminProducts();
      }

    } catch (err) {
      alert("Product add failed");
    }
  });
}

/* =====================================================
   ADMIN – LOAD PRODUCTS
===================================================== */
async function loadAdminProducts() {
  const box = document.getElementById("productList");
  if (!box) return;

  try {
    const res = await fetch(`${API_URL}/products`);
    const products = await res.json();

    box.innerHTML = "";

    if (!products.length) {
      box.innerHTML = "<p>No products found</p>";
      return;
    }

    products.forEach(p => {
      box.innerHTML += `
        <div>
          ${p.image ? `<img src="http://localhost:5000/${p.image}" width="80">` : ""}
          <p><b>${p.name}</b></p>
          <p>₹${p.price}</p>
          <p>${p.description || ""}</p>
        </div>
      `;
    });

  } catch (err) {
    box.innerHTML = "<p>Error loading products</p>";
  }
}

/* =====================================================
   ADMIN – LOAD ORDERS
===================================================== */
async function loadAdminOrders() {
  const box = document.getElementById("orderList");
  if (!box) return;

  try {
    const res = await fetch(`${API_URL}/orders/all`, {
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
          <p><b>Order ID:</b> ${o._id}</p>
          <p>Total: ₹${o.totalAmount}</p>

          <select onchange="updateOrderStatus('${o._id}', this.value)">
            <option value="pending" ${o.status === "pending" ? "selected" : ""}>Pending</option>
            <option value="shipped" ${o.status === "shipped" ? "selected" : ""}>Shipped</option>
            <option value="delivered" ${o.status === "delivered" ? "selected" : ""}>Delivered</option>
          </select>
        </div>
      `;
    });

  } catch (err) {
    box.innerHTML = "<p>Error loading orders</p>";
  }
}

/* =====================================================
   ADMIN – UPDATE ORDER STATUS
===================================================== */
async function updateOrderStatus(orderId, status) {
  try {
    const res = await fetch(`${API_URL}/orders/update-status/${orderId}`, {
      method: "PUT",
      headers: {
        ...authHeader(),
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status })
    });

    const data = await res.json();
    alert(data.message || "Status updated");

  } catch (err) {
    alert("Status update failed");
  }
}

/* =====================================================
   AUTO LOAD (PAGE WISE SAFE)
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  loadAdminProducts();
  loadAdminOrders();
});
