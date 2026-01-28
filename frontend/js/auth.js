/* =====================================================
   LOGIN
===================================================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      alert("Email and password required");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const result = await res.json();
      console.log("LOGIN RESPONSE:", result);

      const token = result.token || result.data?.token;
      const role  = result.role  || result.data?.role;

      if (!res.ok || !token || !role) {
        alert(result.message || "Login failed");
        return;
      }

      setToken(token);

      if (role === "user") {
        window.location.href = "../user/home.html";
      } else if (role === "admin") {
        window.location.href = "../admin/dashboard.html";
      } else if (role === "super_admin") {
        window.location.href = "../super-admin/dashboard.html";
      } else {
        alert("Unknown role");
      }

    } catch (err) {
      console.error("Login error:", err);
      alert("Server error during login");
    }
  });
}

/* =====================================================
   REGISTER
===================================================== */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameEl  = document.getElementById("name");
    const emailEl = document.getElementById("email");
    const passEl  = document.getElementById("password");
    const empEl   = document.getElementById("employeeId");

    const body = {
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      password: passEl.value.trim()
    };

    if (!body.name || !body.email || !body.password) {
      alert("All fields required");
      return;
    }

    if (empEl && empEl.value.trim()) {
      body.employeeId = empEl.value.trim();
    }

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      const result = await res.json();
      console.log("REGISTER RESPONSE:", result);

      if (!res.ok) {
        alert(result.message || "Register failed");
        return;
      }

      const role = result.role || result.data?.role;

      // USER → OTP
      if (role === "user") {
        window.location.href =
          `otp-verify.html?email=${encodeURIComponent(body.email)}`;
      }
      // ADMIN → LOGIN
      else {
        window.location.href = "login.html";
      }

    } catch (err) {
      console.error("Register error:", err);
      alert("Server error during register");
    }
  });
}

/* =====================================================
   OTP VERIFY (NO LOOP FIX)
===================================================== */

const otpForm = document.getElementById("otpForm");

if (otpForm) {
  const email = new URLSearchParams(window.location.search).get("email");

  otpForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const otp = document.getElementById("otp").value.trim();

    if (!otp) {
      alert("OTP required");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/otp/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp })
      });

      const result = await res.json();
      alert(result.message);

      if (res.ok) {
        // ✅ prevent back / reload loop
        window.location.replace("../user/home.html");
      }

    } catch (err) {
      console.error("OTP error:", err);
      alert("Server error during OTP verify");
    }
  });
}
