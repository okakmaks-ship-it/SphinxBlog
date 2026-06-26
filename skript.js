const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-toggle_icon');
const html = document.documentElement;

function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeIcon) {
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});


const filterBtns = document.querySelectorAll('.filter_btn');
const allCats = document.querySelectorAll('.cat_card');

function filterCats(breed) {
  allCats.forEach(cat => {
    const catBreed = cat.dataset.breed;
    
    if (breed === 'all' || catBreed === breed) {
      cat.style.display = ''; 
    } else {
      cat.style.display = 'none'; 
    }
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
   filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterCats(btn.dataset.filter);
    });
});


const contactForm = document.getElementById('contactForm');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');

if (contactForm && emailInput && emailError) {

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      emailError.classList.add('visible');
      emailInput.focus(); 
      return;
    } else {
      emailError.classList.remove('visible');
    }

    const formData = {
      email: email,
      phone: document.getElementById('phone')?.value.trim() || '',
      message: document.getElementById('message')?.value.trim() || '',
    };

    console.log('Данные из формы:', formData);
    alert('Спасибо! Ваше сообщение отправлено.');
    
    contactForm.reset();
  });

  emailInput.addEventListener('input', () => {
    emailError.classList.remove('visible');
  });
}

const privacyLink = document.getElementById('privacyLink');
const modal = document.getElementById('privacyModal');
const modalClose = document.getElementById('modalClose');
const modalAccept = document.getElementById('modalAccept');

function openModal() {
 modal.classList.add('active');
 document.body.style.overflow = 'hidden';
}

function closeModal() {
 modal.classList.remove('active');
 document.body.style.overflow = '';
}

privacyLink.addEventListener('click', (e) => {
 e.preventDefault();
 openModal();
});

modalClose.addEventListener('click', closeModal);
modalAccept.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
 if (e.target === modal) {
 closeModal();
 }
});


const ctaHeroBtn = document.getElementById('ctaHeroBtn');
const ctaHeaderBtn = document.getElementById('ctaHeaderBtn');
const gallerySection = document.getElementById('gallery');
const contactSection = document.getElementById('contacts');

if (ctaHeroBtn && gallerySection) {
  ctaHeroBtn.addEventListener('click', () => {
    gallerySection.scrollIntoView({ behavior: 'smooth' });
  });
}

if (ctaHeaderBtn && contactSection) {
  ctaHeaderBtn.addEventListener('click', () => {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  });
}