document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  const res = await fetch("http://localhost:5000/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, role }),
  });

  const data = await res.json();
  alert(data.message);

  if (data.success) {
    if (data.role === "admin") {
      window.location.href = "admin_dashboard.html";
    } else if (data.role === "customer") {
      window.location.href = "customer_dashboard.html";
    }
  }
});
