// Typing Animation
const typingTextElement = document.querySelector('.typing-text');
const cursorElement = document.querySelector('.cursor');
const textArray = [
    "Coding the future, one line at a time",
    "Full Stack Developer",
    "Problem Solver",
    "Tech Enthusiast"
];
let textArrayIndex = 0;
let charIndex = 0;
let isDeleting = false;
let isTypingPaused = false;

function type() {
    const currentText = textArray[textArrayIndex];
    
    if (isDeleting) {
        typingTextElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    // Set typing speed
    let typingSpeed = isDeleting ? 30 : 100;
    
    // Pause at the end of typing or deleting
    if (!isDeleting && charIndex === currentText.length) {
        isTypingPaused = true;
        typingSpeed = 1500; // Pause before deleting
    } else if (isDeleting && charIndex === 0) {
        isTypingPaused = true;
        typingSpeed = 500; // Pause before typing next text
    }

    // Move to next text or start deleting
    setTimeout(() => {
        if (isTypingPaused) {
            isDeleting = !isDeleting;
            isTypingPaused = false;
            
            if (!isDeleting) {
                textArrayIndex = (textArrayIndex + 1) % textArray.length;
            }
        }
        
        type();
    }, typingSpeed);
}

// Loader functionality
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        // Wait for progress animation to complete, then fade out
        setTimeout(() => {
            loader.classList.add('hide');
            setTimeout(() => {
                loader.style.display = 'none';
                // Start typing animation after loader is hidden
                if (typingTextElement) {
                    setTimeout(type, 300);
                }
            }, 600);
        }, 2500); // Match progress animation duration
    }
});

// Start typing animation when page loads (fallback if loader not present)
document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    if (!loader && typingTextElement) {
        setTimeout(type, 1000);
    }
});

// Center-logo navigation
const navMenu = document.getElementById('navMenu');
const navMenuLinks = navMenu ? navMenu.querySelectorAll('.nav-link') : [];
const navRevealBtn = document.getElementById('navRevealBtn');

// Reveal nav on button click
if (navRevealBtn && navMenu) {
    navRevealBtn.addEventListener('click', () => {
        navMenu.classList.add('open');
        navMenu.setAttribute('aria-hidden', 'false');
        navRevealBtn.classList.add('hidden');
    });
}

// Vanta NET background
let vantaNetEffect;
function initVantaNet() {
    const target = document.getElementById('vanta-net-bg');
    if (!target || !window.VANTA || !window.THREE) return;

    if (vantaNetEffect && typeof vantaNetEffect.destroy === 'function') {
        vantaNetEffect.destroy();
    }

    vantaNetEffect = window.VANTA.NET({
        el: target,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x9f0a2f,
        backgroundColor: 0x000000,
        maxDistance: 21.00
    });
}

document.addEventListener('DOMContentLoaded', initVantaNet);
window.addEventListener('resize', () => {
    if (vantaNetEffect && typeof vantaNetEffect.resize === 'function') {
        vantaNetEffect.resize();
    }
});

// Close when clicking a nav item
navMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        // set active state
        navMenuLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Animate skill cards when in viewport
const skillCards = document.querySelectorAll('.skill-card');

function animateSkillCards() {
    skillCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('visible');
        }, index * 100); // Stagger animation
    });
}

// Animate certification cards when in viewport
const certificationCards = document.querySelectorAll('.certification-card');

function animateCertificationCards() {
    certificationCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('visible');
        }, index * 150); // Stagger animation
    });
}

// (Particles.js background removed)

// Project Modal Functionality
const projectCards = document.querySelectorAll('.project-card');
const modal = document.getElementById('projectModal');
const modalBody = document.querySelector('.modal-body');
const closeModal = document.querySelector('.close-modal');

// Open modal with project details
if (projectCards.length > 0 && modal) {
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').textContent;
            const description = card.querySelector('p').textContent;
            const image = card.querySelector('img').src;
            const techSpans = card.querySelectorAll('.project-tech span');
            let techHtml = '';
            
            techSpans.forEach(span => {
                techHtml += `<span>${span.textContent}</span>`;
            });
            
            modalBody.innerHTML = `
                <div class="modal-project">
                    <div class="modal-project-img">
                        <img src="${image}" alt="${title}">
                    </div>
                    <h3>${title}</h3>
                    <p>${description}</p>
                    <div class="project-tech">
                        ${techHtml}
                    </div>
                    <div class="project-links">
                        <a href="#" class="btn-small">View Project</a>
                        <a href="#" class="btn-small">GitHub</a>
                    </div>
                </div>
            `;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });
}

// Close modal
if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Form submission
const contactFormElement = document.getElementById('contactForm');

if (contactFormElement) {
    contactFormElement.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Here you would normally send the form data to a server
        // For demo purposes, we'll just log it
        console.log('Form submitted:', { name, email, message });
        
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Clear form
        contactFormElement.reset();
    });
}

// Navbar scroll effect
const nav = document.querySelector('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Enhanced Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate skill cards when About section is visible
            if (entry.target.id === 'about') {
                const aboutContent = entry.target.querySelector('.about-content');
                if (aboutContent) {
                    aboutContent.classList.add('visible');
                    setTimeout(() => {
                        animateSkillCards();
                        animateCertificationCards();
                    }, 300);
                }
            }
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
    sectionObserver.observe(section);
});

// Observe section titles
const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.section-title').forEach(title => {
    titleObserver.observe(title);
});

// Observe project cards with stagger effect
const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 150); // Stagger animation
            projectObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.project-card').forEach(card => {
    projectObserver.observe(card);
});

// Observe timeline items
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 200);
            timelineObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.timeline-item').forEach(item => {
    timelineObserver.observe(item);
});

// Observe contact items
const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
            contactObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.contact-item').forEach(item => {
    contactObserver.observe(item);
});

// Observe contact form
const formObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            formObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    formObserver.observe(contactForm);
}

// CTA Section Animation
const ctaSection = document.querySelector('.cta-section');
if (ctaSection) {
    const ctaObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                const ctaContainer = entry.target.querySelector('.cta-container');
                if (ctaContainer) {
                    ctaContainer.style.opacity = '0';
                    ctaContainer.style.transform = 'translateY(30px)';
                    setTimeout(() => {
                        ctaContainer.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                        ctaContainer.style.opacity = '1';
                        ctaContainer.style.transform = 'translateY(0)';
                    }, 100);
                }
                ctaObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    ctaObserver.observe(ctaSection);
}

// Enhanced smooth scroll for CTA buttons
document.querySelectorAll('.cta-btn-primary[href^="#"]').forEach(button => {
    button.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#contact') {
            e.preventDefault();
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const contactForm = contactSection.querySelector('.contact-form');
                if (contactForm) {
                    contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        }
    });
});

// Lazy load images for better performance
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.getAttribute('data-src');
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => {
    imageObserver.observe(img);
});

// Add touch event listeners for better mobile interaction
document.querySelectorAll('.btn, .btn-small, .contact-btn, .resume-btn').forEach(button => {
    button.addEventListener('touchstart', () => {
        button.classList.add('touch-active');
    });
    
    button.addEventListener('touchend', () => {
        button.classList.remove('touch-active');
    });
});

// (Particles.js mobile optimization removed)

// Theme Control Functionality
(function() {
    // Get elements
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const colorPaletteBtn = document.getElementById('colorPaletteBtn');
    const messageBtn = document.getElementById('messageBtn');
    const colorPalettePanel = document.getElementById('colorPalettePanel');
    const messagePanel = document.getElementById('messagePanel');
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const panelCloses = document.querySelectorAll('.theme-panel-close');
    const body = document.body;

    // Theme color mappings
    const themeColors = {
        red: { primary: '#D10A11', secondary: '#8B0000', accent: '#FF4444' },
        orange: { primary: '#FF6B35', secondary: '#CC5500', accent: '#FF8C65' },
        blue: { primary: '#6DCFF6', secondary: '#003C78', accent: '#00D4FF' },
        cyan: { primary: '#00D4FF', secondary: '#0099CC', accent: '#33E0FF' },
        purple: { primary: '#9D4EDD', secondary: '#7B2CBF', accent: '#C77DFF' },
        pink: { primary: '#FF1493', secondary: '#CC1074', accent: '#FF69B4' },
        green: { primary: '#4CAF50', secondary: '#2E7D32', accent: '#66BB6A' },
        emerald: { primary: '#10B981', secondary: '#059669', accent: '#34D399' },
        amber: { primary: '#FF9800', secondary: '#F57C00', accent: '#FFB74D' },
        teal: { primary: '#14B8A6', secondary: '#0D9488', accent: '#5EEAD4' }
    };

    // Load saved theme preferences
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const savedColor = localStorage.getItem('themeColor') || 'blue';

    // Apply saved theme on load
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    // Apply saved color theme
    applyColorTheme(savedColor);

    // Theme toggle functionality
    if (themeToggleBtn && themeIcon) {
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            const isLight = body.classList.contains('light-mode');
            
            if (isLight) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
                localStorage.setItem('theme', 'light');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // Color palette button
    if (colorPaletteBtn) {
        colorPaletteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePanel(colorPalettePanel);
            // Close other panels
            if (messagePanel && messagePanel.classList.contains('active')) {
                togglePanel(messagePanel);
            }
        });
    }

    // Message button
    if (messageBtn) {
        messageBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePanel(messagePanel);
            // Close other panels
            if (colorPalettePanel && colorPalettePanel.classList.contains('active')) {
                togglePanel(colorPalettePanel);
            }
        });
    }

    // Close panel function
    function togglePanel(panel) {
        if (!panel) return;
        panel.classList.toggle('active');
    }

    // Close panels when clicking close button
    panelCloses.forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const panel = closeBtn.closest('.theme-panel');
            if (panel) {
                togglePanel(panel);
            }
        });
    });

    // Close panels when clicking outside
    document.addEventListener('click', (e) => {
        if (colorPalettePanel && colorPalettePanel.classList.contains('active')) {
            if (!colorPalettePanel.contains(e.target) && !colorPaletteBtn.contains(e.target)) {
                togglePanel(colorPalettePanel);
            }
        }
        if (messagePanel && messagePanel.classList.contains('active')) {
            if (!messagePanel.contains(e.target) && !messageBtn.contains(e.target)) {
                togglePanel(messagePanel);
            }
        }
    });

    // Close panels on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Esc') {
            if (colorPalettePanel && colorPalettePanel.classList.contains('active')) {
                togglePanel(colorPalettePanel);
            }
            if (messagePanel && messagePanel.classList.contains('active')) {
                togglePanel(messagePanel);
            }
        }
    });

    // Color swatch selection
    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            const colorName = swatch.getAttribute('data-color');
            
            // Remove active class from all swatches
            colorSwatches.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked swatch
            swatch.classList.add('active');
            
            // Apply color theme
            applyColorTheme(colorName);
            
            // Save to localStorage
            localStorage.setItem('themeColor', colorName);
        });
    });

    // Apply color theme function
    function applyColorTheme(colorName) {
        const colors = themeColors[colorName] || themeColors.blue;
        const root = document.documentElement;
        
        // Update CSS variables
        root.style.setProperty('--m-light-blue', colors.primary);
        root.style.setProperty('--m-dark-blue', colors.secondary);
        root.style.setProperty('--primary-color', colors.primary);
        root.style.setProperty('--secondary-color', colors.secondary);
        root.style.setProperty('--accent-color', colors.accent);
        
        // Update active swatch
        colorSwatches.forEach(swatch => {
            swatch.classList.remove('active');
            if (swatch.getAttribute('data-color') === colorName) {
                swatch.classList.add('active');
            }
        });
    }

    // Prevent panel clicks from closing panels
    [colorPalettePanel, messagePanel].forEach(panel => {
        if (panel) {
            panel.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }
    });
})();
