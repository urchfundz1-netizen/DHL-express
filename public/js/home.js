// public/js/home.js
// Homepage behavior: chrome, services grid, tracking form.

mountChrome('/');



// ---- Tracking form ---------------------------------------------------------
const form = document.getElementById('trackForm');
const input = document.getElementById('trackingInput');
const errorEl = document.getElementById('trackError');

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.classList.remove('hidden');
  input.classList.add('border-brand-red', 'ring-2', 'ring-brand-red/30');
}
function clearError() {
  errorEl.classList.add('hidden');
  input.classList.remove('border-brand-red', 'ring-2', 'ring-brand-red/30');
}

input.addEventListener('input', clearError);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) {
    showError('Please enter a tracking number to continue.');
    input.focus();
    return;
  }
  clearError();
  const normalized = value.replace(/[\s-]+/g, '').toUpperCase();
  // Navigate to the dedicated tracking results page with the code.
  window.location.href = `/tracking?t=${encodeURIComponent(normalized)}`;
});
