/* ==========================================================================
   VAIDIK PUJA PATH - MASTER JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* --- 1. SLIDESHOW FUNCTIONALITY --- */
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    if (slides && slides.length > 0) {
        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                if (i === index) {
                    slide.classList.add('active');
                }
            });
        }

        function moveSlide(step) {
            currentSlide = (currentSlide + step + slides.length) % slides.length;
            showSlide(currentSlide);
        }

        // Expose moveSlide globally so the prev/next buttons work
        window.moveSlide = moveSlide;

        // Initialize first slide
        showSlide(0);

        // Automatically change slide every 4 seconds
        setInterval(() => {
            moveSlide(1);
        }, 4000);
    }

    /* --- 2. READ MORE MODAL FUNCTIONALITY --- */
    const modal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');

    window.openModal = function (title, text) {
        if (modal && modalTitle && modalDescription) {
            modalTitle.innerText = title;
            modalDescription.innerText = text;
            modal.classList.add('active');
        }
    };

    window.closeModal = function () {
        if (modal) {
            modal.classList.remove('active');
        }
    };

    // Close popup modal when clicking outside the box
    window.addEventListener("click", function (event) {
        if (modal && event.target === modal) {
            closeModal();
        }
    });

    /* --- 3. ACTIVE NAV LINK HIGHLIGHT --- */
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const allNavLinks = document.querySelectorAll(".nav-links a");

    allNavLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (href === currentPage) {
            link.classList.add("active");
        }
    });

    /* --- 4. HAMBURGER MENU TOGGLE (Mobile) --- */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            navMenu.classList.toggle('active');
        });

        // Close the menu when a nav link is clicked
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function () {
                navMenu.classList.remove('active');
            });
        });

        // Close the menu when clicking outside
        document.addEventListener('click', function (event) {
            if (!navMenu.contains(event.target) && !hamburgerBtn.contains(event.target)) {
                navMenu.classList.remove('active');
            }
        });
    }

    /* --- 5. PORTFOLIO FILTER FUNCTIONALITY --- */
    window.filterPortfolio = function (category) {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const portfolioCards = document.querySelectorAll('.portfolio-card');

        // Update active class on filter buttons
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.textContent.includes(category) || 
                (btn.getAttribute('onclick') || '').includes("'" + category + "'")) {
                btn.classList.add('active');
            }
        });

        // Show/hide portfolio cards based on category
        portfolioCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'all' || cardCategory === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    };

    /* --- 6. FORM SUBMISSION HANDLING (FormSubmit compatible) --- */
    const isLocalFile = window.location.protocol === 'file:';

    if (isLocalFile) {
        var formNotice = document.createElement('div');
        formNotice.style.cssText = 'background:#fff3cd;color:#856404;border:1px solid #ffeeba;padding:12px 16px;border-radius:6px;margin:0 0 18px 0;font-size:0.9rem;text-align:left;display:none;';
        formNotice.innerHTML = '<i class="fa-solid fa-circle-info"></i> This form is currently previewed as a local file. To submit, please open the website on the live server (Vercel deployment) or via the hosted URL.';

        document.querySelectorAll('form.booking-form, form.feedback-form').forEach(function (form) {
            form.parentNode.insertBefore(formNotice.cloneNode(true), form);
        });

        document.querySelectorAll('form.booking-form, form.feedback-form').forEach(function (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                var notice = form.previousElementSibling;
                if (notice && notice.style) {
                    notice.style.display = 'block';
                }
                if (notice) {
                    notice.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
        });
    }

    /* --- 7. SMOOTH PAGE EXIT TRANSITION --- */
    const pageNavLinks = document.querySelectorAll('a[href$=".html"]');

    pageNavLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const target = this.getAttribute("href");

            if (!target || target.startsWith("#") || target.startsWith("http") || this.target === "_blank") {
                return;
            }

            e.preventDefault();
            document.body.classList.add("fade-out");

            setTimeout(() => {
                window.location.href = target;
            }, 250);
        });
    });

    /* --- 8. SACRED FALLING OM (ॐ) GENERATOR --- */
    let flowerContainer = document.getElementById("flower-container");
    if (!flowerContainer) {
        flowerContainer = document.createElement("div");
        flowerContainer.id = "flower-container";
        flowerContainer.setAttribute("aria-hidden", "true");
        document.body.prepend(flowerContainer);
    }

    const sacredSymbols = ["ॐ", "ॐ", "卐", "ॐ", "✨"];

    function createOm() {
        // Keep active symbols under 16 so the site stays fast and lightweight
        if (!flowerContainer || flowerContainer.children.length >= 16) return;

        const om = document.createElement("span");
        om.classList.add("om-symbol");
        om.innerText = sacredSymbols[Math.floor(Math.random() * sacredSymbols.length)];
        om.style.left = Math.random() * 94 + "vw";

        // Varied sizes (16px to 28px)
        const size = Math.random() * 12 + 16;
        om.style.fontSize = `${size}px`;

        // Smooth, gentle fall (7s - 13s)
        const duration = Math.random() * 6 + 7;
        om.style.animationDuration = `${duration}s`;

        flowerContainer.appendChild(om);

        // Remove element after completion to prevent memory leaks
        setTimeout(() => {
            om.remove();
        }, duration * 1000);
    }

    // Spawns a symbol every 850ms
    setInterval(createOm, 850);

});