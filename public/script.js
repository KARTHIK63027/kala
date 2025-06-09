const form = document.getElementById('contactForm');
form.addEventListener('submit', async function(e) {
  e.preventDefault();
  const formData = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };

  const res = await fetch('http://44.204.55.232:5000/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });

  const data = await res.json();
  alert(data.message);
});
