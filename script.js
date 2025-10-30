document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields.");
  } else {
    alert(`Thanks ${name}! Your message has been sent.`);
    e.target.reset();
  }
});

// Progress animation
window.addEventListener("scroll", () => {
  const progress = document.querySelector(".progress-fill");
  if (progress && window.scrollY + window.innerHeight > progress.offsetTop) {
    progress.style.width = "70%";
  }
});