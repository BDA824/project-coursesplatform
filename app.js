// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 14, 26, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 14, 26, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Course card interactions
const courseCards = document.querySelectorAll('.course-card');

courseCards.forEach(card => {
    const button = card.querySelector('.course-button');
    
    button.addEventListener('click', () => {
        const courseTitle = card.querySelector('.course-title').textContent;
        showNotification(`¡Genial! Pronto podrás acceder al curso de ${courseTitle}`);
    });
});

// Pricing plan interactions
const planButtons = document.querySelectorAll('.plan-button');

planButtons.forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.pricing-card');
        const planName = card.querySelector('.plan-name').textContent;
        
        // Add selection animation
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 200);
        
        showNotification(`¡Excelente elección! Plan ${planName} seleccionado`);
    });
});

// CTA buttons
const ctaButtons = document.querySelectorAll('.cta-button, .hero-cta');

ctaButtons.forEach(button => {
    button.addEventListener('click', () => {
        showNotification('¡Bienvenido! Elige tu plan y empecemos a ganar');
    });
});

// Notification system
function showNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <svg class="notification-icon" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                <path d="M8 12l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 40px;
            background: rgba(0, 217, 255, 0.95);
            backdrop-filter: blur(10px);
            padding: 20px 30px;
            border-radius: 16px;
            box-shadow: 0 8px 32px rgba(0, 217, 255, 0.4);
            z-index: 10000;
            animation: slideInRight 0.4s ease-out, slideOutRight 0.4s ease-in 2.6s;
            border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 12px;
            color: #0a0e1a;
            font-weight: 600;
            font-size: 15px;
        }
        
        .notification-icon {
            width: 24px;
            height: 24px;
            color: #0a0e1a;
            flex-shrink: 0;
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        @media (max-width: 768px) {
            .notification {
                right: 20px;
                left: 20px;
                top: 90px;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    // Remove after animation
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('.approval-section, .section-header').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(element);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// Mouse tracking for gradient orbs
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
    
    const orbs = document.querySelectorAll('.gradient-orb');
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 0.02;
        const x = mouseX * 50 * speed;
        const y = mouseY * 50 * speed;
        orb.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Add hover effect to cards
const allCards = document.querySelectorAll('.course-card, .pricing-card');

allCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Prevent card animations from retriggering
window.addEventListener('load', () => {
    setTimeout(() => {
        courseCards.forEach(card => {
            card.style.animation = 'none';
        });
    }, 2000);
});

// Console easter egg
console.log('%c¡Hola Desarrollador! 👋', 'color: #00d9ff; font-size: 20px; font-weight: bold;');
console.log('%c¿Interesado en cómo construimos esto?', 'color: #9d4edd; font-size: 14px;');
console.log('%cÚnete a nuestros cursos y aprende a crear experiencias increíbles', 'color: #00ffcc; font-size: 12px;');