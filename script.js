
const root = document.documentElement;

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".nav");
  if (nav) {
    fetch("./nav.html")
      .then(res => {
        if (!res.ok) throw new Error("Failed to load nav.html");
        return res.text();
      })
      .then(data => {
        nav.innerHTML = data;

        // Now that nav is inserted, re-select toggle
        const toggle = document.getElementById("themeToggle");
        if (!toggle) return;

        // restore saved theme
        const saved = localStorage.getItem("violet-theme");
        if (saved === "dark") {
          root.classList.add("dark");
          toggle.setAttribute("aria-pressed", "true");
        } else {
          toggle.setAttribute("aria-pressed", "false");
        }

        // add click handler
        toggle.addEventListener("click", () => {
          const isDark = root.classList.toggle("dark");
          localStorage.setItem("violet-theme", isDark ? "dark" : "light");
          toggle.setAttribute("aria-pressed", String(isDark));
        });
      })
      .catch(err => {
        console.error("Error loading nav:", err);
        nav.innerHTML = "<p style='color:red'>Nav failed to load</p>";
      });
  }


});

document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;

    const cards = document.querySelectorAll('.grid .card');
    let visible = 0;

    cards.forEach(card => {
      const t = card.dataset.type || 'all';
      const show = (f === 'all' || t === f);
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    // Handle "no projects" message OUTSIDE the grid
    const grid = document.querySelector('.grid');
    let noMsg = document.querySelector('.no-projects');

    if (visible === 0) {
      if (!noMsg) {
        noMsg = document.createElement('div');
        noMsg.className = 'no-projects';
        noMsg.textContent = "No projects in this category yet.";
        grid.parentNode.appendChild(noMsg);  // 👈 add *after* grid
      }
    } else if (noMsg) {
      noMsg.remove();
    }
  });
});

// ===== Carousel JS =====
const track = document.querySelector('.carousel-track');
if (track) {
  const slides = Array.from(track.children);
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  let currentSlide = 0;

  function updateSlide(position) {
    track.style.transform = `translateX(-${position * 100}%)`;
  }

  nextBtn?.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide(currentSlide);
  });

  prevBtn?.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide(currentSlide);
  });

  // Optional autoplay
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide(currentSlide);
  }, 4000);
}


function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.style.display = 'flex';
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.style.display = 'none';
}
