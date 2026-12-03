for (const button of document.querySelectorAll('[data-copy]')) {
  const code = button.closest('.codebox').querySelector('pre code');
  const status = button.parentElement.querySelector('[role="status"]');
  let timer;
  if (!code || !navigator.clipboard?.writeText) continue;

  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = '[ copied ]';
      status.textContent = 'Código copiado.';
    } catch {
      button.textContent = '[ copy failed ]';
      status.textContent = 'Falha ao copiar o código.';
    }
    timer = setTimeout(() => {
      button.textContent = '[ copy ]';
      status.textContent = '';
    }, 1500);
  });
}
