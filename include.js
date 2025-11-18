// Include external HTML files
async function includeHTML() {
  const elements = document.querySelectorAll("[w3-include-html]");
  const promises = [];

  for (const el of elements) {
    const file = el.getAttribute("w3-include-html");
    if (file) {
      const promise = fetch(file)
        .then(response => {
          if (!response.ok) throw new Error("Content not found: " + file);
          return response.text();
        })
        .then(data => {
          el.innerHTML = data;
          el.removeAttribute("w3-include-html");
        })
        .catch(error => {
          console.error(error);
          el.innerHTML = `<p style="color:red;">${error.message}</p>`;
        });
      promises.push(promise);
    }
  }

  await Promise.all(promises);

  // Recursive for nested includes
  if (document.querySelector("[w3-include-html]")) {
    await includeHTML();
  }
}

// Initialize includes and other features on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  includeHTML();

  // Smooth scroll for internal anchors
  const scrollLinks = document.querySelectorAll('a[href^="#"]');
  scrollLinks.forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});

// Dropdown toggle for menu button
document.addEventListener("click", e => {
  const menuBtn = document.querySelector("#menu-toggle");
  const navMenu = document.querySelector(".dropdown-menu");

  if (!menuBtn || !navMenu) return;

  if (e.target === menuBtn || menuBtn.contains(e.target)) {
    navMenu.classList.toggle("open");
  } else if (!navMenu.contains(e.target)) {
    navMenu.classList.remove("open");
  }
});

// Accordion toggle (better to use CSS classes)
document.addEventListener("click", e => {
  if (e.target.classList.contains("accordion")) {
    e.target.classList.toggle("active");
    const panel = e.target.nextElementSibling;
    if (panel) {
      panel.classList.toggle("open"); // CSS controls visibility
    }
  }
});
