const nav = document.querySelector('.nav');
const menuButton = document.querySelector('.menuButton');
const yearEl = document.getElementById('year');

if (menuButton){
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

if (yearEl){
  yearEl.textContent = new Date().getFullYear();
}

// simple form handler for demo
function handleSubmit(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  if (!name || !email){
    alert('Please fill your name and email');
    return false;
  }
  alert('Thanks ' + name + '. Your message has been noted for the demo.');
  form.reset();
  return false;
}
