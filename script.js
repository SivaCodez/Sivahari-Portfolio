// Theme Toggle with localStorage persistence
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  root.setAttribute('data-theme', savedTheme);
}

themeToggle?.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
});

// Mobile Sidebar Contacts Toggle
const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
const sidebarDetails = document.getElementById('sidebarDetails');

sidebarToggleBtn?.addEventListener('click', () => {
  const isOpen = sidebarDetails.classList.toggle('open');
  sidebarToggleBtn.setAttribute('aria-expanded', String(isOpen));
  sidebarToggleBtn.textContent = isOpen ? 'Hide Contacts' : 'Show Contacts';
});

// Tabbed Navigation (Geo Cherian Mathew inspired)
const navButtons = document.querySelectorAll('.navbar-link[data-tab]');
const panels = document.querySelectorAll('.content-panel');

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');

    navButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    panels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${target}`);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Copy Email Micro-interaction
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyEmailText = document.getElementById('copyEmailText');

copyEmailBtn?.addEventListener('click', async () => {
  const email = 'itzmesivahariratheesh@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    if (copyEmailText) {
      copyEmailText.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailText.textContent = 'Copy Email';
      }, 2000);
    }
  } catch {
    window.location.href = `mailto:${email}`;
  }
});
