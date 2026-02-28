document.getElementById("portfolioForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const profileReader = new FileReader();
  const coverReader = new FileReader();

  const profileImage = document.getElementById("image").files[0];
  const coverImage = document.getElementById("coverImage").files[0];

  profileReader.onload = function () {
    coverReader.onload = function () {

      const portfolioData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        location: document.getElementById("location").value,
        mobile: document.getElementById("mobile").value,
        skills: document.getElementById("skills").value,
        about: document.getElementById("about").value,
        template: document.getElementById("template").value,
        profileImage: profileReader.result,
        coverImage: coverReader.result
      };

      const loggedInEmail = localStorage.getItem("loggedInEmail");
      const portfolioKey = "portfolio_" + loggedInEmail;

      localStorage.setItem(portfolioKey, JSON.stringify(portfolioData));
      window.location.href = "portfolio.html";
    };

    coverReader.readAsDataURL(coverImage);
  };

  profileReader.readAsDataURL(profileImage);
});