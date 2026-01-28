/* =====================================================
   AUTH HEADER
===================================================== */
function authHeader() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + token
  };
}

/* =====================================================
   LOGOUT (LIVE SERVER SAFE)
===================================================== */
function logout() {
  localStorage.clear();
  // dashboard.html / employees.html → index.html
  window.location.href = "../../index.html";
}

// make available for onclick
window.logout = logout;

/* =====================================================
   DARK MODE (THEME TOGGLE)
===================================================== */
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
}

// expose for onclick
window.toggleTheme = toggleTheme;

// auto apply saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

/* =====================================================
   ADD EMPLOYEE (EMPLOYEES PAGE ONLY)
===================================================== */
const employeeForm = document.getElementById("employeeForm");

if (employeeForm) {
  employeeForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const body = {
      employeeId: document.getElementById("employeeId").value,
      email: document.getElementById("email").value
    };

    try {
      const res = await fetch(`${API_URL}/employee/add`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify(body)
      });

      const data = await res.json();
      alert(data.message || "Employee added");

      if (res.ok) {
        employeeForm.reset();
        loadEmployees();
      }
    } catch (err) {
      alert("Employee add failed");
      console.error(err);
    }
  });
}

/* =====================================================
   LOAD EMPLOYEES
===================================================== */
async function loadEmployees() {
  const box = document.getElementById("employeeList");
  if (!box) return;

  try {
    const res = await fetch(`${API_URL}/employee/all`, {
      headers: authHeader()
    });

    const employees = await res.json();
    box.innerHTML = "";

    if (!employees.length) {
      box.innerHTML = "<p>No employees found</p>";
      return;
    }

    employees.forEach(emp => {
      box.innerHTML += `
        <div style="border:1px solid #ddd; padding:10px; margin-bottom:10px;">
          <p><b>ID:</b> ${emp.employeeId}</p>
          <p><b>Email:</b> ${emp.email}</p>
          <p><b>Status:</b> ${emp.active ? "Active" : "Inactive"}</p>
          <button onclick="toggleEmployee('${emp._id}', ${emp.active})">
            ${emp.active ? "Deactivate" : "Activate"}
          </button>
        </div>
      `;
    });

  } catch (err) {
    console.error("Employee load error", err);
    box.innerHTML = "<p>Error loading employees</p>";
  }
}

/* =====================================================
   ACTIVATE / DEACTIVATE EMPLOYEE
===================================================== */
async function toggleEmployee(id, currentStatus) {
  const endpoint = currentStatus
    ? `/employee/deactivate/${id}`
    : `/employee/activate/${id}`;

  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "PUT",
      headers: authHeader()
    });

    const data = await res.json();
    alert(data.message || "Status updated");

    if (res.ok) {
      loadEmployees();
    }
  } catch (err) {
    alert("Status update failed");
    console.error(err);
  }
}

// expose for inline onclick
window.toggleEmployee = toggleEmployee;

/* =====================================================
   AUTO PROTECT + AUTO LOAD (SAFE)
===================================================== */
document.addEventListener("DOMContentLoaded", () => {

  // 🔹 run ONLY on super-admin pages
  if (!window.location.pathname.includes("/super-admin/")) {
    return;
  }

  // 🔒 protect super admin routes
  if (!localStorage.getItem("token")) {
    window.location.href = "../../index.html";
    return;
  }

  // 📦 employees page only
  if (document.getElementById("employeeList")) {
    loadEmployees();
  }
});
