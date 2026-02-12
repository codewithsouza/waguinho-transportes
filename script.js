// ===== DOM Elements =====
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const orcamentoForm = document.getElementById('orcamento-form');
const carouselPrev = document.querySelector('.carousel-btn.prev');
const carouselNext = document.querySelector('.carousel-btn.next');
const fleetGrid = document.querySelector('.fleet-grid');

// ===== Mobile Menu Toggle =====
if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
        
        // Animate hamburger menu
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (mobileMenuToggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(10px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                }
            }
        }
    });
});

// ===== Header Scroll Effect =====
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    }
    
    lastScroll = currentScroll;
});

// ===== Form Validation and Submission =====
if (orcamentoForm) {
    // Phone mask
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            
            if (value.length > 6) {
                value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
            } else if (value.length > 2) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            } else if (value.length > 0) {
                value = `(${value}`;
            }
            
            e.target.value = value;
        });
    }
    
    // Form submission
    orcamentoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(orcamentoForm);
        const data = Object.fromEntries(formData.entries());
        
        const requiredFields = ['finalidade', 'veiculo', 'nome', 'email', 'telefone', 'local-embarque', 'destino'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (input && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#e91e8c';
                setTimeout(() => {
                    input.style.borderColor = '#e0e0e0';
                }, 2000);
            }
        });
        
        if (!isValid) {
            showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Por favor, insira um e-mail válido.', 'error');
            return;
        }
        
        const submitButton = orcamentoForm.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            console.log('Form data:', data);
            orcamentoForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            showNotification('Solicitação enviada com sucesso! Entraremos em contato em breve.', 'success');
        }, 1500);
    });
}

// ===== Notification System =====
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : '⚠'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : '#f44336'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: 400px;
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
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
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .notification-icon {
        font-size: 20px;
        font-weight: bold;
    }
    
    .notification-message {
        font-size: 14px;
        line-height: 1.4;
    }
`;
document.head.appendChild(style);

// ===== Fleet Carousel =====
let currentSlide = 0;
const cardsPerView = window.innerWidth > 1024 ? 4 : window.innerWidth > 768 ? 2 : 1;
let totalSlides = 0;

function updateCarousel() {
    if (!fleetGrid) return;
    
    const cards = fleetGrid.querySelectorAll('.fleet-card');
    totalSlides = Math.ceil(cards.length / cardsPerView);
    
    if (window.innerWidth <= 768) {
        // On mobile, show one card at a time
        cards.forEach((card, index) => {
            card.style.display = index === currentSlide ? 'block' : 'none';
        });
    } else {
        // On desktop, show all cards (carousel disabled)
        cards.forEach(card => {
            card.style.display = 'block';
        });
    }
}

if (carouselPrev) {
    carouselPrev.addEventListener('click', () => {
        currentSlide = currentSlide > 0 ? currentSlide - 1 : totalSlides - 1;
        updateCarousel();
    });
}

if (carouselNext) {
    carouselNext.addEventListener('click', () => {
        currentSlide = currentSlide < totalSlides - 1 ? currentSlide + 1 : 0;
        updateCarousel();
    });
}

// Update carousel on window resize
window.addEventListener('resize', () => {
    updateCarousel();
});

// Initialize carousel
updateCarousel();

// ===== Intersection Observer for Animations =====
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

// Observe fleet cards
document.querySelectorAll('.fleet-card').forEach(card => {
    observer.observe(card);
});

// Parallax do hero desativado para o card do formulário não acompanhar o scroll e cobrir o conteúdo abaixo

// ===== Input Focus Effects =====
const inputs = document.querySelectorAll('input, select');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');
    });
});

// ===== Dropdown Menu Functionality =====
const dropdownItems = document.querySelectorAll('.nav-item.dropdown');
dropdownItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        // Add dropdown menu functionality here if needed
        // For now, just visual feedback with the arrow rotation (handled in CSS)
    });
});

// ===== Console Welcome Message =====
console.log('%c Waguinho Transportes ', 'background: #1e2a5e; color: #00d9ff; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Desenvolvido com ❤️ ', 'background: #e91e8c; color: white; font-size: 14px; padding: 5px;');

// ===== Performance Optimization =====
// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized resize handler
const optimizedResize = debounce(() => {
    updateCarousel();
}, 250);

window.addEventListener('resize', optimizedResize);

// ===== Lazy Loading for Images =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== Initialize on DOM Load =====
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');
    
    // Initialize any additional components here
    console.log('Website initialized successfully!');
});

// ===== FAQ ACCORDION =====
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(other => other.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    const contactTelefone = document.getElementById('contact-telefone');
    if (contactTelefone) {
        contactTelefone.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            if (value.length > 6) {
                value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
            } else if (value.length > 2) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            } else if (value.length > 0) {
                value = `(${value}`;
            }
            e.target.value = value;
        });
    }
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());
        const requiredFields = ['nome', 'email', 'telefone', 'assunto', 'mensagem'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            const input = document.getElementById(`contact-${field}`);
            if (input && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#e91e8c';
                setTimeout(() => { input.style.borderColor = '#e5e5e5'; }, 2000);
            }
        });
        
        const checkbox = contactForm.querySelector('input[type="checkbox"]');
        if (checkbox && !checkbox.checked) {
            isValid = false;
            showNotification('Por favor, aceite receber comunicações.', 'error');
            return;
        }
        
        if (!isValid) {
            showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Por favor, insira um e-mail válido.', 'error');
            return;
        }
        
        const submitBtn = contactForm.querySelector('.submit-button');
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Enviando...</span>';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            console.log('Contact form data:', data);
            contactForm.reset();
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
            showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
        }, 1500);
    });
}

// ===== TABS DA FROTA (Fleet Pro) =====
document.querySelectorAll('.fleet-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.fleetTab;

        document.querySelectorAll('.fleet-tab').forEach(t => {
            t.classList.remove('is-active');
            t.setAttribute('aria-selected', 'false');
        });

        document.querySelectorAll('.fleet-panel').forEach(p => p.classList.remove('is-active'));

        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        const panel = document.querySelector(`.fleet-panel[data-fleet-panel="${target}"]`);
        if (panel) panel.classList.add('is-active');
    });
});

// ===== SMOOTH SCROLL TO #contato e #servicos =====
document.querySelectorAll('a[href="#contato"], a[href="#servicos"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ===== SERVICE CARDS EXPAND/COLLAPSE (Nossos Serviços) – apenas um aberto por vez =====
(function() {
    var expandedCard = null;
    var allServiceCards = document.querySelectorAll('.service-card-expand[data-service]');
    
    function closeAll() {
        allServiceCards.forEach(function(c) {
            c.classList.remove('expanded');
        });
        expandedCard = null;
    }
    
    function openCard(card) {
        closeAll();
        card.classList.add('expanded');
        expandedCard = card;
    }
    
    allServiceCards.forEach(function(card) {
        card.addEventListener('click', function(e) {
            if (e.target.closest('a.service-card-link')) return;
            e.preventDefault();
            var isThisExpanded = card === expandedCard;
            if (isThisExpanded) {
                closeAll();
            } else {
                openCard(card);
            }
        });
    });
})();

// ===== ANIMATE SERVICE CARDS ON SCROLL =====
const serviceCards = document.querySelectorAll('.service-card-expand');
const servicesObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            servicesObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    servicesObserver.observe(card);
});

// ===== ANIMATE FAQ ITEMS ON SCROLL =====
const faqObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 80);
            faqObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

faqItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'all 0.5s ease-out';
    faqObserver.observe(item);
});

// ===== CONTACT SECTION ANIMATION =====
const contactInfo = document.querySelector('.contact-info');
const contactFormWrapper = document.querySelector('.contact-form-wrapper');
const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.2 });

if (contactInfo) {
    contactInfo.style.opacity = '0';
    contactInfo.style.transform = 'translateY(30px)';
    contactInfo.style.transition = 'all 0.8s ease-out';
    contactObserver.observe(contactInfo);
}
if (contactFormWrapper) {
    contactFormWrapper.style.opacity = '0';
    contactFormWrapper.style.transform = 'translateY(30px)';
    contactFormWrapper.style.transition = 'all 0.8s ease-out 0.2s';
    contactObserver.observe(contactFormWrapper);
}

// ===== FAQ KEYBOARD NAVIGATION =====
faqItems.forEach((item, index) => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            question.click();
        }
        if (e.key === 'ArrowDown' && faqItems[index + 1]) {
            e.preventDefault();
            faqItems[index + 1].querySelector('.faq-question').focus();
        }
        if (e.key === 'ArrowUp' && faqItems[index - 1]) {
            e.preventDefault();
            faqItems[index - 1].querySelector('.faq-question').focus();
        }
    });
});