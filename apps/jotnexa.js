const controls = document.querySelector('.jotnexa-theme-controls');
if (controls) {
  controls.hidden = false;
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-theme]');
    if (!button || !controls.contains(button)) return;
    const theme = button.dataset.theme;
    controls.querySelectorAll('button').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    document.querySelectorAll('.jotnexa-screenshot').forEach((image) => {
      const src = `../assets/screenshots/jotnexa/${theme}/${image.dataset.screen}.png`;
      image.src = src;
      image.alt = image.alt.replace(/Jotnexa (dark|light) theme:/, `Jotnexa ${theme} theme:`);
      image.closest('a').href = src;
    });
  });
}
