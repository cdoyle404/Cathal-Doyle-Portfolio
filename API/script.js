const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });
}

const greetingForm = document.querySelector("#greeting-form");
const greetingResult = document.querySelector("#greeting-result");
const visitorName = document.querySelector("#visitor-name");

if (greetingForm && greetingResult && visitorName) {
  greetingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = visitorName.value.trim();

    if (name) {
      greetingResult.textContent = `Hello, ${name}. Thanks for trying the demo!`;
    }
  });
}
