document.addEventListener("DOMContentLoaded", function () {
  const typedElement = document.getElementById("typed-text");
  if (!typedElement) return;

  const titles = [
    "Web Developer",
    "Frontend Developer",
    "PHP Developer",
    "Python Learner",
    "Digital Marketing Learner",
  ];

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentText = "";

  function type() {
    const fullText = titles[titleIndex];

    if (isDeleting) {
      // Delete characters
      currentText = fullText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Add characters
      currentText = fullText.substring(0, charIndex + 1);
      charIndex++;
    }

    typedElement.textContent = currentText;

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === fullText.length) {
      // Pause at end
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  type();
});
