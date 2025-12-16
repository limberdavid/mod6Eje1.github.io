// Botones principales de hero
document.getElementById('btnProjects').addEventListener('click', () => {
  document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('btnContact').addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// Formulario de contacto
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const message = e.target.message.value.trim();

  if (!name || !email || !message) {
    alert('Por favor, completa todos los campos.');
    return;
  }

  // Simular envío exitoso
  alert(`Gracias por tu mensaje, ${name}! Te responderemos pronto.`);

  // Limpiar formulario
  e.target.reset();
});
