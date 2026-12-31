const jvx = document.querySelector('#copy');
const qzz = document.querySelector('#status');

jvx.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('y11y11y');
    qzz.textContent = 'Username copied!';
  } catch {
    qzz.textContent = 'Discord: y11y11y';
  }
});
