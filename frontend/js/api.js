// backend base url
const API_URL = "http://localhost:5000/api";

// save JWT
function setToken(token) {
  localStorage.setItem("token", token);
}

// get JWT
function getToken() {
  return localStorage.getItem("token");
}

// auth header for protected APIs
function authHeader() {
  return {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + getToken()
  };
}

// logout helper
function logout() {
  localStorage.removeItem("token");
  window.location.href = "pages/auth/login.html";
}
