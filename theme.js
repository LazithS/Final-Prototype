(function () {
  try {
    if (localStorage.getItem('fridgeOracleTheme') === 'dark') {
      document.body.classList.add('dark-mode');
    }
  } catch (error) {
    // The toggle still works for this page when browser storage is unavailable.
  }

  const toggleButton = document.querySelector('.theme-toggle');
  if (!toggleButton) return;

  function updateToggleButton() {
    const darkModeIsOn = document.body.classList.contains('dark-mode');
    toggleButton.textContent = darkModeIsOn ? 'Light mode' : 'Dark mode';
    toggleButton.setAttribute(
      'aria-label',
      darkModeIsOn ? 'Switch to light mode' : 'Switch to dark mode'
    );
    toggleButton.setAttribute('aria-pressed', String(darkModeIsOn));
  }

  updateToggleButton();

  toggleButton.addEventListener('click', function () {
    const darkModeIsOn = document.body.classList.toggle('dark-mode');
    try {
      localStorage.setItem('fridgeOracleTheme', darkModeIsOn ? 'dark' : 'light');
    } catch (error) {
      // The selected theme remains active until this page is closed.
    }
    updateToggleButton();
  });
})();
