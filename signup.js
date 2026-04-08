function signup() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  // (Optional) Save user data in localStorage
  const user = { name, email };
  localStorage.setItem("jobboardUser", JSON.stringify(user));
  localStorage.setItem("isLoggedIn", "true");

  // Show success message
  document.getElementById("success").style.display = "block";

  // Redirect to dashboard after 1.5 seconds
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
}
