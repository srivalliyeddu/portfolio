// 🌐 Smooth Scroll for Navigation
document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// 🌙 Dark Mode Toggle
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "🌙 Dark Mode";
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "20px";
toggleBtn.style.right = "20px";
toggleBtn.style.padding = "10px 15px";
toggleBtn.style.background = "#0077ff";
toggleBtn.style.color = "white";
toggleBtn.style.border = "none";
toggleBtn.style.borderRadius = "8px";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.zIndex = "1000";
document.body.appendChild(toggleBtn);

// Remember dark mode preference
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.innerText = "☀️ Light Mode";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    toggleBtn.innerText = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.innerText = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

// ✨ Scroll Reveal Animations
const revealElements = document.querySelectorAll("section, .project, .job, .achievement-card");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Trigger on load

// ⌨️ Typing Effect in About Section
const typingElement = document.createElement("p");
typingElement.setAttribute("id", "typing");
typingElement.style.fontWeight = "bold";
typingElement.style.fontSize = "18px";

const aboutSection = document.querySelector("#about .about-right");
if (aboutSection) {
  aboutSection.insertBefore(typingElement, aboutSection.querySelector("p"));

  const roles = ["Aspiring Developer ", "Java Programmer ", "Web Enthusiast ", "Problem Solver "];
  let roleIndex = 0;
  let charIndex = 0;

  function typeEffect() {
    if (charIndex < roles[roleIndex].length) {
      typingElement.textContent += roles[roleIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeEffect, 100);
    } else {
      setTimeout(eraseEffect, 1500);
    }
  }

  function eraseEffect() {
    if (charIndex > 0) {
      typingElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(eraseEffect, 50);
    } else {
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeEffect, 200);
    }
  }

  typeEffect();
}
