const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

menuBtn.addEventListener('click', () => {
  const opened = navMenu.classList.toggle('open');
  menuBtn.textContent = opened ? '✕' : '☰';
  menuBtn.setAttribute('aria-expanded', String(opened));
});

navMenu.querySelectorAll('a').forEach(item => {
  item.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuBtn.textContent = '☰';
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

const cropAdvice = {
  mahindi: 'Tumia mbegu bora zinazofaa eneo lako, andaa shamba mapema na zingatia nafasi sahihi za upandaji.',
  mpunga: 'Chagua aina ya mpunga inayofaa mazingira yako. Simamia maji, palilia kwa wakati na fuatilia afya ya mimea.',
  maharage: 'Tumia mbegu safi, panda kwa nafasi inayofaa na epuka maji kutuama shambani.',
  nyanya: 'Tumia miche yenye afya, weka shamba safi na simamia umwagiliaji. Kagua mimea mara kwa mara kuona wadudu na magonjwa.',
  viazi: 'Chagua mbegu bora zisizo na dalili za magonjwa, andaa matuta na zingatia kupandia katika udongo wenye rutuba.'
};

document.getElementById('crop').addEventListener('change', function () {
  document.getElementById('adviceText').textContent = cropAdvice[this.value];
});

document.getElementById('year').textContent = new Date().getFullYear();
