document.addEventListener('DOMContentLoaded', () => { 
    // 1. Mobile Navigation Toggle (Existing code) 
    const menuToggle = document.getElementById('mobile-menu'); 
    const nav = document.querySelector('nav'); 
    const navList = nav ? nav.querySelector('ul') : null;
     
    // ... (rest of nav code) ... 
    if (menuToggle) { 
        // ensure aria-expanded default for accessibility
        if (!menuToggle.hasAttribute('aria-expanded')) menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.addEventListener('click', () => { 
            // CSS expects the .active class on the <ul> (see style.css @media rules)
            if (navList) {
                navList.classList.toggle('active');
                // update aria-expanded
                const expanded = navList.classList.contains('active');
                menuToggle.setAttribute('aria-expanded', String(expanded));
            } else if (nav) {
                // fallback: toggle on nav if ul is not found
                nav.classList.toggle('active');
            }
        }); 
    } 
 
    document.querySelectorAll('nav a').forEach(link => { 
        link.addEventListener('click', () => { 
            // close mobile menu by removing .active from the <ul> (or <nav> as fallback)
            if (navList && navList.classList.contains('active')) { 
                navList.classList.remove('active'); 
                if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
            } else if (nav && nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        }); 
    }); 
 
    // 2. Enrollment Form Submission Handling (Existing code) 
    const form = document.getElementById('enrollmentForm'); 
    const formMessage = document.getElementById('formMessage'); 
 
    if (form) { 
        form.addEventListener('submit', function(event) { 
            event.preventDefault(); 
            // ... (rest of form validation code) ... 
            const fullName = document.getElementById('fullName').value; 
            const email = document.getElementById('email').value; 
            const course = document.getElementById('course').value; 
 
            if (!fullName || !email || !course) { 
                formMessage.textContent = 'Please fill out all required fields.'; 
                formMessage.style.color = 'red'; 
                return; 
            } 
 
            formMessage.textContent = `Thank you, ${fullName}! Your enrollment for the ${course} course has been submitted. We will contact you shortly.`; 
            formMessage.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            formMessage.style.color = 'white';
            formMessage.style.padding = '1rem';
            formMessage.style.borderRadius = '15px';
            formMessage.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.3)';
            form.reset(); 
        }); 
    } 

    // Contact Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    const contactMessage = document.getElementById('contactMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const contactName = document.getElementById('contactName').value;
            const contactEmail = document.getElementById('contactEmail').value;
            const contactSubject = document.getElementById('contactSubject').value;
            const contactMsg = document.getElementById('contactMessage').value;

            if (!contactName || !contactEmail || !contactSubject || !contactMsg) {
                contactMessage.textContent = 'Please fill out all required fields.';
                contactMessage.style.background = '#f5576c';
                contactMessage.style.color = 'white';
                contactMessage.style.padding = '1rem';
                contactMessage.style.borderRadius = '15px';
                contactMessage.style.boxShadow = '0 4px 20px rgba(245, 87, 108, 0.3)';
                return;
            }

            contactMessage.textContent = `Thank you, ${contactName}! Your message has been sent successfully. We will get back to you soon.`;
            contactMessage.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            contactMessage.style.color = 'white';
            contactMessage.style.padding = '1rem';
            contactMessage.style.borderRadius = '15px';
            contactMessage.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.3)';
            contactForm.reset();
        });
    }
 
    // 3. Modern Scroll-Reveal Animation 
    const sections = document.querySelectorAll('section:not(.hero-section)'); 
    const observerOptions = { 
        root: null,  
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    }; 
 
    const sectionObserver = new IntersectionObserver((entries, observer) => { 
        entries.forEach(entry => { 
            if (entry.isIntersecting) { 
                entry.target.classList.add('visible'); 
                observer.unobserve(entry.target); 
            } 
        }); 
    }, observerOptions); 
 
    sections.forEach((section, index) => { 
        // Add staggered delay
        section.style.transitionDelay = `${index * 0.1}s`;
        sectionObserver.observe(section); 
    });

    // Make hero section visible immediately
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.classList.add('visible');
    } 
 
    // NEW: Dark Mode Toggle Functionality (cleaned and guarded)
    (function() {
        const darkModeToggle = document.getElementById('darkModeToggle');
        const body = document.body;

        // Apply saved theme even if toggle button is missing
        function applySavedTheme() {
            const currentTheme = localStorage.getItem('theme') || 'light';
            body.classList.remove('light-mode', 'dark-mode'); // Clean start
            body.classList.add(`${currentTheme}-mode`);
            return currentTheme;
        }

        if (darkModeToggle) {
            const currentTheme = applySavedTheme();

            // Update the button icon based on the current mode
            function updateIcon(mode) {
                if (mode === 'dark') {
                    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>'; // Sun icon for switching to light
                } else {
                    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>'; // Moon icon for switching to dark
                }
            }

            updateIcon(currentTheme);

            darkModeToggle.addEventListener('click', () => {
                const newMode = body.classList.contains('dark-mode') ? 'light' : 'dark';

                // Toggle class on body
                body.classList.remove('light-mode', 'dark-mode');
                body.classList.add(`${newMode}-mode`);

                // Save preference to local storage
                localStorage.setItem('theme', newMode);

                // Update the button icon
                updateIcon(newMode);
            });
        } else {
            // Ensure theme is applied even if there's no toggle in the DOM
            applySavedTheme();
        }
    })();
});