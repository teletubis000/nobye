const xq = document.querySelector('#copy');
const zzk = document.querySelector('#status');

xq.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('y11y11y');
    zzk.textContent = 'Username copied!';
  } catch {
    zzk.textContent = 'Discord: y11y11y';
  }
});
