document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       1. PRELOADER
       ========================================================================== */
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
            setTimeout(() => {
                preloader.remove();
            }, 500);
        });
        
        // Fallback in case load event takes too long
        setTimeout(() => {
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
        }, 3000);
    }

    /* ==========================================================================
       2. DARK / LIGHT THEME TOGGLE
       ========================================================================== */
    const themeToggleBtn = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;

    // Check for saved theme preference, otherwise default to 'dark'
    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    htmlElement.setAttribute("data-theme", savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = htmlElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            
            htmlElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("portfolio-theme", newTheme);
        });
    }

    /* ==========================================================================
       3. MOBILE NAVIGATION HAMBURGER MENU
       ========================================================================== */
    const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-item");

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener("click", () => {
            mobileMenuToggle.classList.toggle("active");
            navLinks.classList.toggle("active");
        });

        // Close mobile menu when clicking a link
        navItems.forEach(item => {
            item.addEventListener("click", () => {
                mobileMenuToggle.classList.remove("active");
                navLinks.classList.remove("active");
            });
        });
    }

    /* ==========================================================================
       4. TYPED.JS ANIMATION
       ========================================================================== */
    const typedTextElement = document.getElementById("typed-text");
    if (typedTextElement) {
        // If Typed.js library is available
        if (typeof Typed !== "undefined") {
            new Typed("#typed-text", {
                strings: [
                    "Electrical Engineering Student",
                    "Embedded Systems & IoT Developer",
                    "AI & Machine Learning Enthusiast",
                    "Full-Stack Web Developer"
                ],
                typeSpeed: 60,
                backSpeed: 40,
                backDelay: 2000,
                loop: true,
                showCursor: false
            });
        } else {
            // Fallback lightweight custom typewriter effect
            const strings = [
                "Electrical Engineering Student",
                "Embedded Systems & IoT Developer",
                "AI & Machine Learning Enthusiast",
                "Full-Stack Web Developer"
            ];
            let stringIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            
            function type() {
                const currentString = strings[stringIndex];
                if (isDeleting) {
                    typedTextElement.textContent = currentString.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typedTextElement.textContent = currentString.substring(0, charIndex + 1);
                    charIndex++;
                }
                
                let typeSpeed = isDeleting ? 30 : 60;
                
                if (!isDeleting && charIndex === currentString.length) {
                    typeSpeed = 2000; // Pause at end of word
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    stringIndex = (stringIndex + 1) % strings.length;
                    typeSpeed = 500; // Pause before typing next word
                }
                
                setTimeout(type, typeSpeed);
            }
            type();
        }
    }

    /* ==========================================================================
       5. ACTIVE NAV LINK HIGHLIGHT ON SCROLL & SCROLLED NAVBAR STYLING
       ========================================================================== */
    const header = document.querySelector(".navbar-container");
    const sections = document.querySelectorAll("section");
    
    window.addEventListener("scroll", () => {
        let scrollY = window.pageYOffset;
        
        // Add shadow/adjust height on scrolled navbar
        if (header) {
            if (scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
        
        // Highlight active link
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // Offset for fixed navbar
            const sectionId = current.getAttribute("id");
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-links a[href*=${sectionId}]`)?.classList.add("active");
            } else {
                document.querySelector(`.nav-links a[href*=${sectionId}]`)?.classList.remove("active");
            }
        });
    });

    /* ==========================================================================
       6. SKILL BARS PROGRESS ANIMATION (ON SCROLL)
       ========================================================================== */
    const skillsSection = document.getElementById("skills");
    const skillBars = document.querySelectorAll(".skill-bar-fill");
    let skillsAnimated = false;

    function animateSkills() {
        if (!skillsSection) return;
        const sectionPos = skillsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.1;

        if (sectionPos < screenPos && !skillsAnimated) {
            skillBars.forEach(bar => {
                const targetWidth = bar.getAttribute("data-width");
                bar.style.width = targetWidth;
            });
            skillsAnimated = true;
        }
    }
    
    window.addEventListener("scroll", animateSkills);
    // Call once initially in case section is already in view
    animateSkills();

    /* ==========================================================================
       7. PROJECTS FILTERING
       ========================================================================== */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active class from all buttons and add to the clicked one
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const filterValue = btn.getAttribute("data-filter");
            
            projectCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");
                
                if (filterValue === "all" || cardCategory === filterValue) {
                    card.style.display = "flex";
                    // Trigger reflow/fade animation
                    card.style.opacity = "0";
                    setTimeout(() => {
                        card.style.opacity = "1";
                    }, 50);
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    /* ==========================================================================
       8. CONTACT FORM INTERACTIVE SUBMISSION
       ========================================================================== */
    const contactForm = document.getElementById("portfolio-contact-form");
    const formResponseMsg = document.getElementById("form-response-msg");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Stop page reload
            
            // Gather input fields
            const name = document.getElementById("form-name").value.trim();
            const email = document.getElementById("form-email").value.trim();
            const subject = document.getElementById("form-subject").value.trim();
            const message = document.getElementById("form-message").value.trim();
            
            // Basic verification
            if (!name || !email || !subject || !message) {
                showResponse("Please fill in all details.", "error");
                return;
            }
            
            // Visual loading state
            const submitBtn = contactForm.querySelector(".btn-submit");
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>`;
            
            // Simulate API transmission (e.g. EmailJS or Formspree integration)
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                // Show gorgeous custom response message
                showResponse(`Thank you, ${name}! Your message has been sent successfully.`, "success");
                contactForm.reset();
            }, 1800);
        });
    }

    function showResponse(text, type) {
        if (!formResponseMsg) return;
        
        formResponseMsg.textContent = text;
        formResponseMsg.className = `form-response ${type}`;
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formResponseMsg.style.display = "none";
        }, 5000);
    }

    /* ==========================================================================
       9. AOS (ANIMATE ON SCROLL) INITIALIZATION
       ========================================================================== */
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 900,
            once: true,
            offset: 100,
            easing: 'ease-in-out'
        });
    }
});
