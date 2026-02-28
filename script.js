function generatePortfolio() {
  const name = document.getElementById("name").value;
  const course = document.getElementById("course").value;
  const about = document.getElementById("about").value;
  const skills = document.getElementById("skills").value.split(",");

  document.getElementById("pName").innerText = name;
  document.getElementById("pCourse").innerText = course;
  document.getElementById("pAbout").innerText = about;

  const skillBox = document.getElementById("pSkills");
  skillBox.innerHTML = "";

  skills.forEach(skill => {
    if (skill.trim() !== "") {
      const span = document.createElement("span");
      span.className = "skill";
      span.innerText = skill.trim();
      skillBox.appendChild(span);
    }
  });

  document.getElementById("portfolio").style.display = "block";
}