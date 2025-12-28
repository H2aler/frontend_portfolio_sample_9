// Grid Background Animation
const gridBackground = document.querySelector('.grid-background');
let gridOffset = 0;

function animateGrid() {
    gridOffset += 0.5;
    if (gridBackground) {
        gridBackground.style.backgroundPosition = `${gridOffset}px ${gridOffset}px`;
    }
    requestAnimationFrame(animateGrid);
}
animateGrid();

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Hide/show navbar on scroll
    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Nav Link Active State
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Hero Intro Animation
const introText = document.querySelector('.intro-text');
if (introText) {
    setTimeout(() => {
        introText.classList.add('visible');
    }, 300);
}

// Hero Title Animation
const titleParts = document.querySelectorAll('.title-part');
titleParts.forEach((part, index) => {
    setTimeout(() => {
        part.classList.add('visible');
    }, 600 + index * 300);
});

// Hero Description Animation
const heroDescription = document.querySelector('.hero-description');
if (heroDescription) {
    setTimeout(() => {
        heroDescription.classList.add('visible');
    }, 1500);
}

// Visual Grid Animation
const gridItems = document.querySelectorAll('.grid-item');
gridItems.forEach((item, index) => {
    setTimeout(() => {
        item.classList.add('visible');
    }, 2000 + index * 100);
    
    // 각 아이템마다 다른 회전 속도와 지연 시간 적용
    const rotationSpeed = 15 + (index * 2); // 15초~25초 사이의 다양한 속도
    const rotationDelay = index * 0.5; // 각 아이템마다 약간씩 다른 시작 시간
    
    item.style.animationDuration = `${rotationSpeed}s`;
    item.style.animationDelay = `${rotationDelay}s`;
    
    // Random color on hover with gradient
    item.addEventListener('mouseenter', () => {
        const gradients = [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
        ];
        const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
        item.style.background = randomGradient;
        item.style.borderColor = 'transparent';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.background = 'var(--border-color)';
        item.style.borderColor = 'var(--border-color)';
    });
});

// Number Counter Animation
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    entry.target.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    entry.target.textContent = target;
                    entry.target.classList.add('counted');
                }
            };
            
            updateCounter();
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// Stat Box Animation
const statBoxes = document.querySelectorAll('.stat-box');
statBoxes.forEach((box, index) => {
    setTimeout(() => {
        box.classList.add('visible');
    }, 2500 + index * 200);
});

// Work Items Animation
const workItems = document.querySelectorAll('.work-item');
const workObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 150);
        }
    });
}, { threshold: 0.2 });

workItems.forEach(item => {
    workObserver.observe(item);
});

// Work Item Hover Effect
workItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const workNumber = item.querySelector('.work-number');
        const workTech = item.querySelectorAll('.work-tech span');
        
        if (workNumber) {
            workNumber.style.transform = 'scale(1.4) rotate(10deg)';
            workNumber.style.color = 'var(--accent-blue)';
        }
        
        workTech.forEach((tech, index) => {
            setTimeout(() => {
                tech.style.transform = 'translateY(-3px)';
                tech.style.borderColor = 'var(--accent-blue)';
                tech.style.color = 'var(--accent-blue)';
            }, index * 50);
        });
    });
    
    item.addEventListener('mouseleave', () => {
        const workNumber = item.querySelector('.work-number');
        const workTech = item.querySelectorAll('.work-tech span');
        
        if (workNumber) {
            workNumber.style.transform = 'scale(1) rotate(0)';
            workNumber.style.color = '';
        }
        
        workTech.forEach(tech => {
            tech.style.transform = '';
            tech.style.borderColor = '';
            tech.style.color = '';
        });
    });
});

// Section Title Animation
const sectionTitles = document.querySelectorAll('.section-title');
sectionTitles.forEach(title => {
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.3 });
    
    titleObserver.observe(title);
});

// Skills Animation
const skillRows = document.querySelectorAll('.skill-row');
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
                
                const skillProgress = entry.target.querySelector('.skill-progress');
                const progress = skillProgress.getAttribute('data-progress');
                
                skillProgress.style.width = progress + '%';
            }, index * 100);
        }
    });
}, { threshold: 0.3 });

skillRows.forEach(row => {
    skillsObserver.observe(row);
});

// Skill Row Hover Effect
skillRows.forEach(row => {
    row.addEventListener('mouseenter', () => {
        row.style.transform = 'translateX(15px) scale(1.02)';
        row.style.backgroundColor = 'rgba(0, 102, 255, 0.05)';
        row.style.paddingLeft = '10px';
        row.style.borderLeft = '3px solid var(--accent-blue)';
        
        const skillProgress = row.querySelector('.skill-progress');
        if (skillProgress) {
            skillProgress.style.boxShadow = '0 0 10px rgba(0, 102, 255, 0.5)';
        }
    });
    
    row.addEventListener('mouseleave', () => {
        row.style.transform = 'translateX(0) scale(1)';
        row.style.backgroundColor = 'transparent';
        row.style.paddingLeft = '';
        row.style.borderLeft = '';
        
        const skillProgress = row.querySelector('.skill-progress');
        if (skillProgress) {
            skillProgress.style.boxShadow = '';
        }
    });
});

// About Text Animation
const aboutTexts = document.querySelectorAll('.about-text p');
aboutTexts.forEach((text, index) => {
    const textObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 200);
            }
        });
    }, { threshold: 0.3 });
    
    textObserver.observe(text);
});

// Contact Cards Animation
const contactCards = document.querySelectorAll('.contact-card');
const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 150);
        }
    });
}, { threshold: 0.2 });

contactCards.forEach(card => {
    contactObserver.observe(card);
});

// Contact Text Animation
const contactText = document.querySelector('.contact-text');
if (contactText) {
    const contactTextObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.3 });
    
    contactTextObserver.observe(contactText);
}

// Contact Card Hover Effect
contactCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const moveX = (x - centerX) / 15;
        const moveY = (y - centerY) / 15;
        
        card.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translate(0, 0)';
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Current Year
document.getElementById('current-year').textContent = new Date().getFullYear();

// Parallax Effect for Visual Grid
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const visualGrid = document.querySelector('.visual-grid');
    
    if (visualGrid && scrolled < window.innerHeight) {
        visualGrid.style.transform = `translateY(${scrolled * 0.2}px) rotate(${scrolled * 0.05}deg)`;
        visualGrid.style.opacity = 1 - (scrolled / window.innerHeight) * 0.3;
    }
    
    // Parallax for stat boxes
    const statBoxes = document.querySelectorAll('.stat-box');
    statBoxes.forEach((box, index) => {
        if (scrolled < window.innerHeight) {
            const offset = (scrolled * 0.1) * (index + 1);
            box.style.transform = `translateY(${offset}px)`;
        }
    });
});

// Work Link Click Effect
const workLinks = document.querySelectorAll('.work-link');
workLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        link.style.transform = 'translateX(20px)';
        setTimeout(() => {
            link.style.transform = '';
        }, 300);
    });
});

// Action Button Ripple Effect
const actionButtons = document.querySelectorAll('.action-btn');
actionButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple style
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(26, 26, 26, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Random Glitch Effect on Title
const heroTitle = document.querySelector('.hero-title');
let glitchTimeout;

function glitchEffect() {
    const parts = heroTitle.querySelectorAll('.title-part');
    const randomPart = parts[Math.floor(Math.random() * parts.length)];
    
    if (randomPart && randomPart.classList.contains('visible')) {
        randomPart.style.transform = `translateY(${Math.random() * 8 - 4}px) translateX(${Math.random() * 8 - 4}px) rotateZ(${Math.random() * 10 - 5}deg)`;
        randomPart.style.opacity = '0.7';
        randomPart.style.textShadow = `2px 2px 0 var(--accent-blue), -2px -2px 0 var(--accent-purple)`;
        
        setTimeout(() => {
            randomPart.style.transform = '';
            randomPart.style.opacity = '';
            randomPart.style.textShadow = '';
        }, 150);
    }
    
    glitchTimeout = setTimeout(glitchEffect, 3000 + Math.random() * 2000);
}

setTimeout(() => {
    glitchEffect();
}, 3000);

// Title Part Hover Effect
titleParts.forEach(part => {
    part.addEventListener('mouseenter', () => {
        part.style.transform = 'scale(1.1)';
        part.style.color = 'var(--accent-blue)';
    });
    
    part.addEventListener('mouseleave', () => {
        part.style.transform = '';
        part.style.color = '';
    });
});

// Scroll Progress Indicator
let scrollProgress = 0;
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    scrollProgress = (scrolled / (docHeight - windowHeight)) * 100;
});

// Nav Link Hover Effect
navLinks.forEach((link, index) => {
    link.addEventListener('mouseenter', () => {
        link.style.transform = `translateY(-3px) scale(1.1)`;
        link.style.color = 'var(--accent-blue)';
        link.style.letterSpacing = '2px';
    });
    
    link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateY(0) scale(1)';
        if (!link.classList.contains('active')) {
            link.style.color = '';
        }
        link.style.letterSpacing = '';
    });
});

// Work Item Number Animation
workItems.forEach(item => {
    const workNumber = item.querySelector('.work-number');
    if (workNumber) {
        item.addEventListener('mouseenter', () => {
            workNumber.style.letterSpacing = '8px';
            workNumber.style.textShadow = '0 0 20px rgba(0, 102, 255, 0.5)';
        });
        
        item.addEventListener('mouseleave', () => {
            workNumber.style.letterSpacing = '0';
            workNumber.style.textShadow = '';
        });
    }
});


// Section Title Glow Effect
sectionTitles.forEach(title => {
    title.addEventListener('mouseenter', () => {
        title.style.textShadow = '0 0 30px rgba(0, 102, 255, 0.5)';
        title.style.transform = 'scale(1.05)';
    });
    
    title.addEventListener('mouseleave', () => {
        title.style.textShadow = '';
        title.style.transform = '';
    });
});

// Contact Card Icon Animation
contactCards.forEach(card => {
    const icon = card.querySelector('.contact-icon');
    if (icon) {
        card.addEventListener('mouseenter', () => {
            icon.style.transform = 'rotate(360deg) scale(1.2)';
            icon.style.transition = 'transform 0.6s ease';
        });
        
        card.addEventListener('mouseleave', () => {
            icon.style.transform = 'rotate(0deg) scale(1)';
        });
    }
});

// Scroll Progress Bar
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #0066ff, #8b5cf6);
    z-index: 10000;
    transform-origin: left;
    width: 0%;
    transition: width 0.1s ease;
    box-shadow: 0 2px 10px rgba(0, 102, 255, 0.5);
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const progress = (scrolled / (docHeight - windowHeight)) * 100;
    progressBar.style.width = progress + '%';
});
