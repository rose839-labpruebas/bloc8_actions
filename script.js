document.addEventListener('DOMContentLoaded', () => {
  const boto = document.getElementById('boto-missatge');
  const missatge = document.getElementById('missatge');

  boto.addEventListener('click', () => {
    missatge.textContent = 'La interacció amb JavaScript funciona correctament.';
  });
});
