/* ===================================== */
/* LOAD PORTFOLIO */
/* ===================================== */
document.addEventListener("DOMContentLoaded", () => {

  const loggedInEmail = localStorage.getItem("loggedInEmail");

  // 🚫 Not logged in → go to login page
  if (!loggedInEmail) {
    alert("Please login first.");
    window.location.href = "index.html";
    return;
  }

  const portfolioKey = "portfolio_" + loggedInEmail;
  const data = JSON.parse(localStorage.getItem(portfolioKey));

  // 🚫 No portfolio found → go to create page
  if (!data) {
    window.location.href = "portfolio-form.html";
    return;
  }

  /* ============================= */
  /* APPLY TEMPLATE */
  /* ============================= */
  if (data.template) {
    document.body.classList.add(data.template);
  }

  /* ============================= */
  /* DISPLAY USER DATA */
  /* ============================= */
  document.getElementById("name").innerText = data.name || "";
  document.getElementById("email").innerText = data.email || "";
  document.getElementById("mobile").innerText = data.mobile || "";
  document.getElementById("about").innerText = data.about || "";

  document.getElementById("locationSkills").innerText =
    (data.location || "") + " | " + (data.skills || "");

  if (data.profileImage) {
    document.getElementById("profileImage").src = data.profileImage;
  }

  if (data.coverImage) {
    document.getElementById("coverImage").src = data.coverImage;
  }

  /* ============================= */
  /* LOAD DARK MODE */
  /* ============================= */
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }

  /* ============================= */
  /* AUTHORISED EDIT CHECK */
  /* ============================= */
  if (loggedInEmail !== data.email) {
    const actions = document.querySelector(".actions");
    if (actions) {
      actions.style.display = "none";
    }
  }

});


/* ===================================== */
/* EDIT PORTFOLIO */
/* ===================================== */
function editPortfolio() {
  window.location.href = "portfolio-form.html";
}


/* ===================================== */
/* DOWNLOAD PORTFOLIO */
/* ===================================== */
function downloadPortfolio() {
  const actions = document.querySelector(".actions");
  const toggle = document.querySelector(".theme-toggle");

  if (actions) actions.style.display = "none";
  if (toggle) toggle.style.display = "none";

  window.print();

  setTimeout(() => {
    if (actions) actions.style.display = "block";
    if (toggle) toggle.style.display = "block";
  }, 1000);
}


/* ===================================== */
/* DARK / LIGHT THEME */
/* ===================================== */
function toggleTheme() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}


/* ===================================== */
/* LOGOUT */
/* ===================================== */
function logout() {
  localStorage.removeItem("loggedInEmail");
  window.location.href = "index.html";
}