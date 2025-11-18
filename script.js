// ---------- Include HTML (header, nav, footer) ----------
document.addEventListener("DOMContentLoaded", () => {
  includeHTML();
});

async function includeHTML() {
  const elements = document.querySelectorAll("[w3-include-html]");
  for (const el of elements) {
    const file = el.getAttribute("w3-include-html");
    if (file) {
      try {
        const response = await fetch(file);
        if (!response.ok) throw new Error(`Failed to load: ${file}`);
        const data = await response.text();
        el.innerHTML = data;
        el.removeAttribute("w3-include-html");
        console.log(`✅ Included: ${file}`);
        await includeHTML(); // handle nested includes
      } catch (err) {
        console.error(`❌ Error including ${file}:`, err);
        el.innerHTML = `<p style="color:red;">Content not found.</p>`;
      }
    }
  }
  // Dispatch event after all includes loaded
  document.dispatchEvent(new Event('includesLoaded'));
}

// ---------- Run after includes are loaded ----------
document.addEventListener("includesLoaded", () => {

  // ---------- Dropdown Menu Accessibility ----------
  const dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector("a");

    // Toggle dropdown on click
    trigger.addEventListener("click", e => {
      e.preventDefault();
      const isOpen = dropdown.classList.contains("open");
      closeAllDropdowns();
      if (!isOpen) dropdown.classList.add("open");
    });

    // Open dropdown on focus (keyboard users)
    trigger.addEventListener("focus", () => {
      closeAllDropdowns();
      dropdown.classList.add("open");
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", e => {
    if (!e.target.closest(".dropdown")) closeAllDropdowns();
  });

  function closeAllDropdowns() {
    dropdowns.forEach(d => d.classList.remove("open"));
  }

  // ---------- Expandable Sections ----------
  const expandables = document.querySelectorAll(".expandable");

  expandables.forEach(section => {
    section.addEventListener("click", () => {
      section.classList.toggle("expanded");
      const content = section.querySelector(".expand-content");
      if (content) {
        content.style.display = section.classList.contains("expanded") ? "block" : "none";
      }
    });
  });

  // ---------- Smooth Scroll Between Sections ----------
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

  // ---------- Media Toggle Buttons ----------
  const mediaButtons = document.querySelectorAll(".media-toggle");

  mediaButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const mediaSection = document.getElementById(targetId);

      if (mediaSection) {
        mediaSection.classList.toggle("visible");
        btn.textContent = mediaSection.classList.contains("visible")
          ? "Hide Media"
          : "Show Media";
      }
    });
  });

});
