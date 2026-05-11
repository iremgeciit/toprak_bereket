// Hamburger menü
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  // Dışarı tıklayınca kapat
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    }
  });
}

// Navbar scroll efekti
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

// Ürünler sayfası — filtre butonları
document.querySelectorAll('.filter-list a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.filter-list a').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    const cat = link.dataset.cat;
    document.querySelectorAll('.products-category').forEach(section => {
      section.style.display = (cat === 'all' || section.dataset.cat === cat) ? '' : 'none';
    });
  });
});

// Form gönderim
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.submit-btn');
    btn.textContent = '✓ Mesajınız alındı!';
    btn.style.background = '#27ae60';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Mesaj & Sipariş Gönder';
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3500);
  });
}

// Hamburger aktif çizgi animasyonu CSS'e ekle
const style = document.createElement('style');
style.textContent = `
  .navbar.scrolled { background: rgba(20,16,10,0.98) !important; }
  .hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .hamburger.active span:nth-child(2) { opacity: 0; }
  .hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
`;
document.head.appendChild(style);
