document.addEventListener("DOMContentLoaded", function () {
  const login = document.getElementById("login");

  if (login) {
    login.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      // Fake login validation
      if (email && password) {
        // Save fake login session
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("userEmail", email);
login.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  // Fake login validation
  if (email && password) {
    // Save fake login session
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("userEmail", email);

    // ✅ Redirect to your custom page
    window.location.href = "home.html";  // <-- Change this line
  } else {
    alert("Invalid login.");
  }
});

        // Redirect to dashboard
        window.location.href = "https://moseskim-001.github.io/Train-booking/";
      } else {
        alert("Invalid login.");
      }
    });
  }

  // Logout handler (if present)
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("loggedIn");
      localStorage.removeItem("userEmail");
      window.location.href = "index.html";
    });
  }

  // Protect dashboard from unauthenticated access
  if (window.location.pathname.includes("dashboard.html")) {
    const loggedIn = localStorage.getItem("loggedIn");
    if (loggedIn !== "true") {
      alert("You must log in first.");
      window.location.href = "index.html";
    }
  }
});
