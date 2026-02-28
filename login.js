function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    alert("No data found. Please create a new account.");
    return;
  }

  localStorage.setItem("loggedInEmail", email);

  const portfolioKey = "portfolio_" + email;

  if (localStorage.getItem(portfolioKey)) {
    window.location.href = "portfolio.html";
  } else {
    window.location.href = "portfolio-form.html";
  }
}