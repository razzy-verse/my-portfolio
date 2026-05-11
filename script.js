// ============================================================
// TANYI RANSON — script.js
// All the interactive features live here.
// ============================================================


// ── 1. THEME SWITCHER (Dark / Light mode) ─────────────────
// Finds the button and toggles the theme when clicked.

const themeBtn  = document.getElementById('theme-btn');
const themeIcon = document.getElementById('theme-icon');

themeBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', next);
  themeIcon.className = next === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';

  // Save choice so the page remembers it next time you open it
  localStorage.setItem('theme', next);
});

// On page load — restore saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeIcon.className = savedTheme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}


// ── 2. GEOLOCATION GREETING ───────────────────────────────
// Asks the browser for the user's location, then converts
// the coordinates into a city name using a free API.

const greetingEl = document.getElementById('greeting');

if ('geolocation' in navigator) {
  navigator.geolocation.getCurrentPosition(

    // Runs if user ALLOWS location
    async (position) => {
      const { latitude, longitude } = position.coords;
      try {
        const res  = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        );
        const data = await res.json();

        // Try different address fields — not every area has a "city"
        const city =
          data.address.city     ||
          data.address.town     ||
          data.address.village  ||
          data.address.county   ||
          'Your City';

        greetingEl.textContent = `Hello from ${city}! I'm a Web Developer`;
      } catch {
        // API call failed — use a safe fallback
        greetingEl.textContent = "Hello! I'm a Web Developer";
      }
    },

    // Runs if user DENIES location (totally fine)
    () => {
      greetingEl.textContent = "Hello! I'm a Web Developer";
    }
  );
}


// ── 3. SKILL FILTER ───────────────────────────────────────
// When you click a skill badge, only projects that use
// that skill are shown. Others are hidden.

const skillBadges  = document.querySelectorAll('.skill-badge');
const projectCards = document.querySelectorAll('.card');

skillBadges.forEach((badge) => {
  badge.addEventListener('click', () => {

    // Remove "active" highlight from all badges
    skillBadges.forEach(b => b.classList.remove('active'));

    // Add "active" highlight to the one that was clicked
    badge.classList.add('active');

    const filter = badge.getAttribute('data-filter');

    projectCards.forEach((card) => {
      const tags = card.getAttribute('data-tags'); // e.g. "html css js"

      if (filter === 'all') {
        card.classList.remove('hidden'); // show all
      } else if (tags.includes(filter)) {
        card.classList.remove('hidden'); // show matching
      } else {
        card.classList.add('hidden');    // hide non-matching
      }
    });
  });
});


// ── 4. CONTACT FORM ───────────────────────────────────────
// Shows a success message when the form is submitted.
// (Without a backend server this won't actually send an email.
//  To make it send real emails, look up Formspree.io — it's free.)

const contactForm  = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Stop the page from refreshing
  formFeedback.textContent = "✅ Message sent! I'll get back to you soon.";
  contactForm.reset();  // Clear the form fields
  setTimeout(() => { formFeedback.textContent = ''; }, 5000); // Hide after 5s
});


// ── 5. NAVBAR SHADOW ON SCROLL ────────────────────────────
// Adds a subtle shadow to the nav bar when you scroll down.

window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.style.boxShadow = window.scrollY > 20
    ? '0 4px 22px rgba(0,0,0,0.18)'
    : 'none';
});
