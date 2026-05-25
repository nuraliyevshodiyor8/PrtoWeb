// Mobil menyuni boshqarish (Hamburger menu)
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Ikonkani o'zgartirish (bars -> times)
    const icon = mobileMenu.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Skrol paytida menyu havolalarini faollashtirish (Scroll Spy)
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });
});

// Aloqa formasini tekshirish va tasdiqlash
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Sahifa qayta yuklanishini to'xtatadi
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if(name && email && message) {
        // Professional bildirishnoma (Xabarni haqiqiy backend bo'lganda yuborish mumkin)
        alert(`Rahmat, ${name}! Xabaringiz muvaffaqiyatli qabul qilindi. Tez orada siz bilan bog'lanamiz.`);
        contactForm.reset(); // Formani tozalash
    } else {
        alert('Iltimos, barcha maydonlarni to\'ldiring!');
    }
});