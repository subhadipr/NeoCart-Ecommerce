// ================= PASSWORD MODAL =================
function openPasswordModal() {
  const modal = document.getElementById("passwordModal");
  if (modal) modal.style.display = "flex";
}

function closePasswordModal() {
  const modal = document.getElementById("passwordModal");
  if (modal) modal.style.display = "none";
}

function changePassword() {
  alert("Password updated (backend ready)");
  closePasswordModal();
}
