function updateClock() {
  const now = new Date();
  const datePart = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
  const timePart = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
  });

  const timeElement = document.getElementById('current-time');
  timeElement.textContent = datePart + ' • ' + timePart;
  timeElement.setAttribute('datetime', now.toISOString());
}

updateClock();
setInterval(updateClock, 60000);

const settingsForm = document.getElementById('settings-form');
const saveMessage = document.getElementById('save-message');

settingsForm.addEventListener('submit', event => {
  event.preventDefault();
  saveMessage.textContent = 'Settings updated for this demo session.';
});