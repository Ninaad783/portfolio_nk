document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // THEME SWITCHER
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
    }

    // Toggle Theme
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light');
        }
    });


    // ==========================================================================
    // TYPEWRITER EFFECT
    // ==========================================================================
    const typewriterEl = document.getElementById('typewriter');
    const words = ["Frontend Developer", "UI/UX Designer", "Creative Thinker", "Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Erase faster
        } else {
            typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    if (typewriterEl) {
        type();
    }


    // ==========================================================================
    // MOBILE NAVIGATION
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });


    // ==========================================================================
    // SCROLL EVENTS (HEADER & SCROLL TO TOP)
    // ==========================================================================
    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scroll-to-top');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Header scrolled class
        if (scrollPos > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll to top button show/hide
        if (scrollPos > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }

        // Scroll Spy - Highlight active nav links
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100; // offset for nav header
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // Scroll to Top action
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    // ==========================================================================
    // PORTFOLIO FILTER
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioGrid = document.getElementById('portfolio-grid');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active to current
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Visual fade out
            portfolioGrid.style.opacity = '0';

            setTimeout(() => {
                portfolioItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    if (filterValue === 'all' || itemCategory === filterValue) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                });

                // Visual fade back in
                portfolioGrid.style.opacity = '1';
            }, 300);
        });
    });


    // ==========================================================================
    // CONTACT FORM VALIDATION & INTERACTIVE RESPONSE
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const successOverlay = document.getElementById('form-success');
    const resetFormBtn = document.getElementById('reset-form-btn');

    // Simple Email Regex helper
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    // Form inputs
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');

    // Input event listeners to clear errors on type
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        input.addEventListener('input', () => {
            const group = input.closest('.form-group');
            if (group) group.classList.remove('invalid');
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        // Validate Name
        if (!nameInput.value.trim()) {
            nameInput.closest('.form-group').classList.add('invalid');
            isFormValid = false;
        } else {
            nameInput.closest('.form-group').classList.remove('invalid');
        }

        // Validate Email
        if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
            emailInput.closest('.form-group').classList.add('invalid');
            isFormValid = false;
        } else {
            emailInput.closest('.form-group').classList.remove('invalid');
        }

        // Validate Subject
        if (!subjectInput.value.trim()) {
            subjectInput.closest('.form-group').classList.add('invalid');
            isFormValid = false;
        } else {
            subjectInput.closest('.form-group').classList.remove('invalid');
        }

        // Validate Message
        if (!messageInput.value.trim()) {
            messageInput.closest('.form-group').classList.add('invalid');
            isFormValid = false;
        } else {
            messageInput.closest('.form-group').classList.remove('invalid');
        }

        if (isFormValid) {
            // Form is valid - enter loading state
            submitBtn.classList.add('loading');
            submitBtn.setAttribute('disabled', 'true');
            
            // Disable input fields
            [nameInput, emailInput, subjectInput, messageInput].forEach(field => {
                field.setAttribute('disabled', 'true');
            });

            // Simulate form submission
            setTimeout(() => {
                // Show Success Overlay Panel
                successOverlay.classList.add('show');
                
                // Clear loading state
                submitBtn.classList.remove('loading');
                submitBtn.removeAttribute('disabled');
            }, 1800);
        }
    });

    // Reset Form (Show form again)
    resetFormBtn.addEventListener('click', () => {
        // Reset overlay
        successOverlay.classList.remove('show');
        
        // Re-enable and clear fields
        [nameInput, emailInput, subjectInput, messageInput].forEach(field => {
            field.removeAttribute('disabled');
            field.value = '';
        });
    });
});
