document.addEventListener("DOMContentLoaded", function () {
  //  Intersection Observer for fade/slide
  const animateElements = document.querySelectorAll(
    ".fade-in, .slide-up, .skill-progress, .stat-number",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;

          // Handle fade-in / slide-up
          if (
            el.classList.contains("fade-in") ||
            el.classList.contains("slide-up")
          ) {
            el.classList.add("visible");
          }

          // Handle skill progress bars
          if (el.classList.contains("skill-progress")) {
            const percent = el.getAttribute("data-percent");
            if (percent) {
              el.style.width = percent + "%";
            }
          }

          // Handle counter numbers
          if (el.classList.contains("stat-number")) {
            const count = parseInt(el.getAttribute("data-count"), 10);
            if (!isNaN(count)) {
              animateCounter(el, count);
            }
          }

          // Unobserve after animation to save resources
          observer.unobserve(el);
        }
      });
    },
    {
      threshold: 0.2,
    },
  );

  // Observe all relevant elements
  animateElements.forEach((el) => observer.observe(el));

  // Also observe sections for active nav (handled separately)
  // ---------- Active nav link on scroll ----------
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateActiveLink() {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink);

  // ---------- Counter animation ----------
  function animateCounter(element, target) {
    let current = 0;
    const increment = Math.ceil(target / 60); // 60 steps
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = current;
      }
    }, 25);
  }

  // Back-to-top button
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Navbar sticky behavior
  const header = document.getElementById("header");
  let lastScrollY = 0;
  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
});
