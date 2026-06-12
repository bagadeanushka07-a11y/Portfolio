<<<<<<< HEAD
// Typed.js Animation
var typed = new Typed(".text", {
    strings: ["software Engineer","Frontend Developer"],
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
    // Change this path to match your actual PDF file name and location
    // Examples:
    // 'resume.pdf' - if file is in same folder
    // 'my-cv.pdf' - if file has different name
    // 'docs/resume.pdf' - if file is in a subfolder
    const pdfPath = 'Anushka_Bagade_Resume.pdf';
    
    // Create download link
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = 'Anushka_Bagade_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success notification
    showNotification('Resume download started!', 'success');
}

// ============================================
// NOTIFICATION FUNCTION
// ============================================
function showNotification(message, type) {
    // Remove any existing notification
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    notification.innerHTML = `
        <div style="background: ${bgColor}; color: ${textColor}; padding: 12px 24px; border-radius: 8px; margin-bottom: 10px; font-weight: 500; box-shadow: 0 0 20px rgba(139, 7, 240, 0.78);">
            ${message}
        
        </div>
    `;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '1000';
    notification.style.animation = 'slideInNotification 0.3s ease';
    document.body.appendChild(notification);
    
    // Add animation styles if not exists
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInNotification {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutNotification {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================
document.querySelectorAll('.navbar a, .btn-box, .footer-iconTop a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only handle links that start with # and are not just "#"
        if (href && href.startsWith('#') && href !== '#') {
            e.preventDefault();
            
            const targetId = href.substring(1); // Remove the # symbol
            const target = document.getElementById(targetId);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update URL without jumping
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
const revealElements = document.querySelectorAll('.services-list div, .portfolio-card, .skill-bar, .radial-bar');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('revealed');
        }
    });
};

// Add CSS class for reveal animation if not already in stylesheet
if (!document.querySelector('#reveal-styles')) {
    const style = document.createElement('style');
    style.id = 'reveal-styles';
    style.textContent = `
        .services-list div, .portfolio-card, .skill-bar, .radial-bar {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .services-list div.revealed, .portfolio-card.revealed, 
        .skill-bar.revealed, .radial-bar.revealed {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ============================================
// PROGRESS BAR ANIMATION ON SCROLL
// ============================================
const progressBars = document.querySelectorAll('.progress');
const skillSection = document.querySelector('.skills');

const animateProgressBars = () => {
    if (!skillSection) return;
    
    const sectionTop = skillSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (sectionTop < windowHeight - 100) {
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.transition = 'width 1.5s ease-in-out';
            void bar.offsetWidth; // Force reflow
            bar.style.width = width;
        });
        window.removeEventListener('scroll', animateProgressBars);
    }
};

window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);

// ============================================
// FORM VALIDATION AND SUBMIT HANDLER
// ============================================
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[placeholder="Your Name"]').value;
        const email = this.querySelector('input[placeholder="Your Email"]').value;
        const subject = this.querySelector('input[placeholder="Subject"]').value;
        const message = this.querySelector('textarea').value;
        
        if (!name || !email || !message) {
            showNotification('Please fill in all required fields!', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address!', 'error');
            return;
        }
        
        showNotification('Message sent successfully! I will get back to you soon.', 'success');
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
console.log("%c🚀 Welcome to Anushka Bagade's Portfolio!", "color: #c77dff; font-size: 20px; font-weight: bold;");
console.log("%cThank you for visiting! Feel free to explore my work.", "color: #ededed; font-size: 14px;");

console.log("%cThank you for visiting! Feel free to explore my work.", );
// ============================================
// FIX FOR HOME SECTION (to ensure it works after navigation)
// ============================================
// This ensures that when page loads with a hash in URL, it scrolls correctly
if (window.location.hash) {
    const targetId = window.location.hash.substring(1);
    const target = document.getElementById(targetId);
    if (target) {
        setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// ============================================
// BACK TO TOP BUTTON VISIBILITY
// ============================================
const backToTop = document.querySelector('.footer-iconTop a');
if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.opacity = '1';
        } else {
            backToTop.style.opacity = '0.7';
        }
    });
=======
// Typed.js Animation
var typed = new Typed(".text", {
    strings: ["software Engineer","Frontend Developer"],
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
    // Change this path to match your actual PDF file name and location
    // Examples:
    // 'resume.pdf' - if file is in same folder
    // 'my-cv.pdf' - if file has different name
    // 'docs/resume.pdf' - if file is in a subfolder
    const pdfPath = 'Anushka_Bagade_Resume.pdf';
    
    // Create download link
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = 'Anushka_Bagade_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success notification
    showNotification('Resume download started!', 'success');
}

// ============================================
// NOTIFICATION FUNCTION
// ============================================
function showNotification(message, type) {
    // Remove any existing notification
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    notification.innerHTML = `
        <div style="background: ${bgColor}; color: ${textColor}; padding: 12px 24px; border-radius: 8px; margin-bottom: 10px; font-weight: 500; box-shadow: 0 0 20px rgba(139, 7, 240, 0.78);">
            ${message}
        
        </div>
    `;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '1000';
    notification.style.animation = 'slideInNotification 0.3s ease';
    document.body.appendChild(notification);
    
    // Add animation styles if not exists
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInNotification {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutNotification {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================
document.querySelectorAll('.navbar a, .btn-box, .footer-iconTop a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only handle links that start with # and are not just "#"
        if (href && href.startsWith('#') && href !== '#') {
            e.preventDefault();
            
            const targetId = href.substring(1); // Remove the # symbol
            const target = document.getElementById(targetId);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update URL without jumping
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
const revealElements = document.querySelectorAll('.services-list div, .portfolio-card, .skill-bar, .radial-bar');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('revealed');
        }
    });
};

// Add CSS class for reveal animation if not already in stylesheet
if (!document.querySelector('#reveal-styles')) {
    const style = document.createElement('style');
    style.id = 'reveal-styles';
    style.textContent = `
        .services-list div, .portfolio-card, .skill-bar, .radial-bar {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .services-list div.revealed, .portfolio-card.revealed, 
        .skill-bar.revealed, .radial-bar.revealed {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ============================================
// PROGRESS BAR ANIMATION ON SCROLL
// ============================================
const progressBars = document.querySelectorAll('.progress');
const skillSection = document.querySelector('.skills');

const animateProgressBars = () => {
    if (!skillSection) return;
    
    const sectionTop = skillSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (sectionTop < windowHeight - 100) {
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.transition = 'width 1.5s ease-in-out';
            void bar.offsetWidth; // Force reflow
            bar.style.width = width;
        });
        window.removeEventListener('scroll', animateProgressBars);
    }
};

window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);

// ============================================
// FORM VALIDATION AND SUBMIT HANDLER
// ============================================
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[placeholder="Your Name"]').value;
        const email = this.querySelector('input[placeholder="Your Email"]').value;
        const subject = this.querySelector('input[placeholder="Subject"]').value;
        const message = this.querySelector('textarea').value;
        
        if (!name || !email || !message) {
            showNotification('Please fill in all required fields!', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address!', 'error');
            return;
        }
        
        showNotification('Message sent successfully! I will get back to you soon.', 'success');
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
console.log("%c🚀 Welcome to Anushka Bagade's Portfolio!", "color: #c77dff; font-size: 20px; font-weight: bold;");
console.log("%cThank you for visiting! Feel free to explore my work.", "color: #ededed; font-size: 14px;");

console.log("%cThank you for visiting! Feel free to explore my work.", );
// ============================================
// FIX FOR HOME SECTION (to ensure it works after navigation)
// ============================================
// This ensures that when page loads with a hash in URL, it scrolls correctly
if (window.location.hash) {
    const targetId = window.location.hash.substring(1);
    const target = document.getElementById(targetId);
    if (target) {
        setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// ============================================
// BACK TO TOP BUTTON VISIBILITY
// ============================================
const backToTop = document.querySelector('.footer-iconTop a');
if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.opacity = '1';
        } else {
            backToTop.style.opacity = '0.7';
        }
    });
>>>>>>> 408aa4eb8a6999ea7c49ff48a2c571debfe0386b
}