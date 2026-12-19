const services = document.querySelectorAll('.selector details');
const routes = document.querySelectorAll('.branch');

function updateMap() {
  services.forEach((service, index) => routes[index].classList.toggle('active', service.open));
}

services.forEach(service => service.addEventListener('toggle', updateMap));
updateMap();

const copy = document.querySelector('.copy');
if (navigator.clipboard?.writeText) {
  const label = copy.querySelector('span');
  const code = document.querySelector('.terminal code');
  let reset;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent);
      label.textContent = 'Copied';
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(code);
      label.textContent = 'Copy selected text manually';
    }
    reset = setTimeout(() => { label.textContent = 'Copy commands'; }, 3200);
  });
}
