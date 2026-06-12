// Typed.js Animation
var typed = new Typed(".text", {
    strings: ["Frontend Developer",  "Software Engineer" ],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true,
    showCursor: true,
    cursorChar: "|"
});

// ============================================
// DOWNLOAD RESUME FUNCTION
// ============================================
function downloadResume() {
    const pdfPath = 'Anushka_Bagade_Resume .pdf';
    
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = 'Anushka_Bagade_Resume .pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('✨ Resume download started! ✨', 'success');
}

// ============================================
// NOTIFICATION FUNCTION - Attractive Pink/Purple
// ============================================
function showNotification(message, type) {
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    
    notification.innerHTML = `
        <div style="background: linear-gradient(135deg, #ff6b9d, #b77dff); color: #fff; padding: 14px 28px; border-radius: 50px; margin-bottom: 10px; font-weight: 500; box-shadow: 0 5px 25px rgba(255, 107, 157, 0.4); backdrop-filter: blur(10px);">
            💜 ${message} 💖
        </div>
    `;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '1000';
    notification.style.animation = 'slideInNotification 0.3s ease';
    document.body.appendChild(notification);
    
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInNotification {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutNotification {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// SMOOTH SCROLLING
// ============================================
document.querySelectorAll('.navbar a, .btn-box, .footer-iconTop a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href && href.startsWith('#') && href !== '#') {
            e.preventDefault();
            const targetId = href.substring(1);
            const target = document.getElementById(targetId);
            
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                history.pushState(null, null, href);
            }
        }
    });
});

// ============================================
// ACTIVE NAVIGATION LINK ON SCROLL
// ============================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar a');
    
    let currentSection = '';
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
const revealElements = document.querySelectorAll('.services-list div, .portfolio-card, .skill-compact-card');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('revealed');
        }
    });
};

if (!document.querySelector('#reveal-styles')) {
    const style = document.createElement('style');
    style.id = 'reveal-styles';
    style.textContent = `
        .services-list div, .portfolio-card, .skill-compact-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        .services-list div.revealed, .portfolio-card.revealed, .skill-compact-card.revealed {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ============================================
// FORM VALIDATION
// ============================================
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[placeholder="Your Name"]').value;
        const email = this.querySelector('input[placeholder="Your Email"]').value;
        const message = this.querySelector('textarea').value;
        
        if (!name || !email || !message) {
            showNotification('💕 Please fill in all required fields! 💕', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('💜 Please enter a valid email address! 💜', 'error');
            return;
        }
        
        showNotification('🎀 Message sent successfully! I will get back to you soon! 🎀', 'success');
        this.reset();
    });
}

// ============================================
// DYNAMIC YEAR IN FOOTER
// ============================================
const footerText = document.querySelector('.footer-text p');
if (footerText) {
    const currentYear = new Date().getFullYear();
    footerText.innerHTML = footerText.innerHTML.replace('2025', currentYear);
}

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log("%c🌸✨ Welcome to Anushka Bagade's Portfolio! ✨🌸", "color: #ff6b9d; font-size: 20px; font-weight: bold;");
console.log("%c💜 Thank you for visiting! Feel free to explore my beautiful work. 💖", "color: #b77dff; font-size: 14px;");

// ============================================
// HASH SCROLL FIX
// ============================================
if (window.location.hash) {
    const targetId = window.location.hash.substring(1);
    const target = document.getElementById(targetId);
    if (target) {
        setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}