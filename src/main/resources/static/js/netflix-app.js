/**
 * MECHAA - Interactive Netflix Engine
 * Controls carousels, modal preview dialogs, navbar transitions, and audio cues.
 */

function initAllNetflixApp() {
    const loader = document.getElementById('mechaa-loader');
    if (!loader || loader.classList.contains('loader-hidden')) {
        document.documentElement.classList.add('nf-hero-entered');
    }
    initThemeSwitcher();
    initNavbarScroll();
    initCarousels();
    initSectionAccordions();
    initNetflixModal();
    initKeyboardShortcuts();
    initHeroMusicPlayer();
    initStarfieldAndComets();
    initPlanetParallax();
    initMobileNav();
    initDesktopNavSpy();
    initLayorCursor();
    initScrollReveals();
    initHoverImagePreview();
    initContactForm();
    initTechMarquee();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllNetflixApp);
} else {
    initAllNetflixApp();
}

/**
 * 1. Navbar transparent-to-black scroll behavior
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.nf-navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });
}

/**
 * 2. Horizontal Carousels with Left/Right Chevrons
 */
function initCarousels() {
    const carousels = document.querySelectorAll('.nf-carousel-wrapper');
    const updaters = [];

    carousels.forEach(carousel => {
        const track = carousel.querySelector('.nf-carousel-track');
        const prevBtn = carousel.querySelector('.nf-slider-prev');
        const nextBtn = carousel.querySelector('.nf-slider-next');

        if (!track || !prevBtn || !nextBtn) return;

        const cards = Array.from(track.children);
        const section = carousel.closest('section');
        const dotsWrap = section ? section.querySelector('.nf-carousel-dots') : null;
        const counterEl = section ? section.querySelector('.nf-carousel-counter') : null;
        let dots = [];

        function getStepSize() {
            const firstCard = cards[0];
            if (!firstCard) return 420;
            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.columnGap || style.gap) || 24;
            return Math.round(firstCard.getBoundingClientRect().width + gap);
        }

        function updateControls() {
            const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
            prevBtn.disabled = track.scrollLeft <= 8;
            nextBtn.disabled = track.scrollLeft >= maxScroll - 8;

            if (cards.length > 0 && (dots.length || counterEl)) {
                const step = getStepSize();
                const activeIdx = Math.min(
                    cards.length - 1,
                    Math.max(0, Math.round(track.scrollLeft / Math.max(1, step)))
                );
                if (counterEl) {
                    counterEl.textContent = `${activeIdx + 1} / ${cards.length}`;
                }
                dots.forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === activeIdx);
                });
            }
        }

        if (dotsWrap && cards.length > 1) {
            dotsWrap.innerHTML = '';
            dots = cards.map((_, idx) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'nf-carousel-dot' + (idx === 0 ? ' active' : '');
                dot.setAttribute('aria-label', `Go to item ${idx + 1}`);
                dot.addEventListener('click', () => {
                    track.scrollTo({ left: idx * getStepSize(), behavior: 'smooth' });
                });
                dotsWrap.appendChild(dot);
                return dot;
            });
        }

        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -getStepSize(), behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: getStepSize(), behavior: 'smooth' });
        });

        track.addEventListener('scroll', updateControls, { passive: true });
        window.addEventListener('resize', updateControls, { passive: true });
        updaters.push(updateControls);
        updateControls();
    });

    window.__refreshCarousels = () => {
        updaters.forEach(fn => fn());
    };
}

/**
 * 3. Netflix "More Info" Popup Modal
 */
const isFileOrPreview = window.location.protocol === 'file:' || window.location.pathname.includes('preview.html');
const imgPrefix = isFileOrPreview ? 'src/main/resources/static/images/' : '/images/';

const projectData = {
    "peerprints": {
        title: "PeerPrints - Decentralized Campus P2P Printing Network",
        badge: "FEATURED ONGOING PROJECT • ACTIVE DEVELOPMENT",
        year: "2026",
        rating: "UiTM Kampus Jasin",
        duration: "Active Development",
        category: "Full-Stack Web & Decentralized Campus Services",
        imageUrl: imgPrefix + "peerprints-storyboard.svg",
        description: "An on-demand peer-to-peer printing marketplace and network engineered for university campuses. Solves long print queues and late-night assignment printing emergencies by connecting students with nearby peer print-hosts across residential colleges and faculties.",
        features: [
            "Smart document queue & automated page count / quote calculator for PDF & DOCX submissions.",
            "Host dashboard allowing student printer owners to accept jobs, track print queues, and manage payouts.",
            "Real-time order status tracking with instant notifications and pickup location coordination.",
            "Built with secure authentication and responsive mobile-first architecture for on-the-go student submissions."
        ],
        technologies: ["Full-Stack", "JavaScript / TypeScript", "REST APIs", "Cloud Services", "Mobile-First"],
        githubUrl: "https://github.com/M-MECH4",
        liveUrl: null,
        bgGradient: "linear-gradient(135deg, #2b0e3d, #140721, #141414)"
    },
    "hearmeout": {
        title: "HearMeOut - AI Sign Language & Accessible Counter Kiosk",
        badge: "#1 IN SOFTWARE TODAY",
        year: "2026",
        rating: "UiTM CS / MFD",
        duration: "Multi-Station Kiosk",
        category: "AI & Computer Vision / Assistive Tech",
        imageUrl: imgPrefix + "hearmeout-storyboard.svg",
        description: "Accessible assistive kiosk system featuring real-time Bahasa Isyarat Malaysia (BIM) sign language recognition via MediaPipe AI, a 3D animated signing avatar, a speech-to-text counter console, an interactive SVG body map triage station with Wong-Baker pain scale, and an instantaneous 1-tap SOS emergency dispatch with GPS coordinates.",
        features: [
            "MediaPipe AI sign language model recognizing Malaysian Sign Language (BIM) via web camera.",
            "Interactive SVG medical body map triage station with Wong-Baker pain classification.",
            "Cross-tab WebSocket real-time synchronization between staff console and customer kiosk.",
            "1-tap SOS emergency assistance broadcasting live GPS coordinates."
        ],
        technologies: ["Python", "MediaPipe AI", "WebSockets", "JavaScript (ES6)", "HTML5 / CSS3", "BIM"],
        githubUrl: "https://github.com/M-MECH4",
        liveUrl: null,
        bgGradient: "linear-gradient(135deg, #3b0d11, #1a080a, #141414)"
    },
    "mustang": {
        title: "CSC584: X-Pert Detailing Car AutoSpa Booking Management System",
        badge: "CSC584 ENTERPRISE PROJECT",
        year: "2024",
        rating: "UiTM CSC584",
        duration: "7 Tables • PL/SQL Triggers",
        category: "Enterprise Java & Relational Database Architecture",
        imageUrl: imgPrefix + "car-autospa-ui.webp",
        description: "UiTM CSC584 Enterprise Programming Project: Comprehensive Car AutoSpa & Detailing workshop booking management architecture with a 7-entity relational schema (STAFF hierarchy, CUSTOMER, VEHICLE, and PACKAGE specialization for ROUTINE and FESTIVE discounts). Implemented Oracle PL/SQL triggers for automated human-friendly ID generation ('C001', 'S001', 'P001', 'B001'), composite-key transaction integrity, multi-RDBMS compatibility (Oracle, MySQL, PostgreSQL), and a companion Heroku OTP verification microservice.",
        features: [
            "7-Table normalized schema: STAFF (hierarchical owner-staff relation), CUSTOMER, VEHICLE, PACKAGE, ROUTINE, FESTIVE, BOOKING.",
            "PL/SQL triggers (TRG_CUSTOMER_ID, TRG_STAFF_ID, etc.) generating automated alphanumeric IDs.",
            "Table inheritance specialization: Festive detailing packages with dynamic discount rules (0-100%).",
            "CSC584 Enterprise Coursework repository hosted at https://github.com/M-MECH4/Car-Autospa-Booking-Management-System.",
            "Deployed companion student OTP verification microservice on Heroku (mustang-otp-service-uitm)."
        ],
        technologies: ["Java Servlet", "JSP", "Oracle SQL", "PL/SQL Triggers", "PostgreSQL", "Heroku", "Tomcat"],
        githubUrl: "https://github.com/M-MECH4/Car-Autospa-Booking-Management-System",
        liveUrl: null,
        bgGradient: "linear-gradient(135deg, #0d2238, #0a131c, #141414)"
    },
    "gym": {
        title: "FitCore - CSC584 Gym Management System",
        badge: "CSC584 ENTERPRISE PROJECT",
        year: "2024",
        rating: "UiTM Melaka Kampus Jasin",
        duration: "Full MVC Web App • JSP & Servlets",
        category: "Enterprise Java MVC & Gym Operations Management",
        imageUrl: imgPrefix + "fitcore-gym-ui.webp",
        description: "UiTM Melaka Kampus Jasin CSC584 Enterprise Programming Project: A comprehensive Gym Management Web System built with Java MVC architecture. Engineered for complete gym operational workflows: member onboarding (120+ active members), equipment inventory management (32+ equipment records), membership payment processing, dynamic promotional discount codes (15% member specials), and staff administrative reporting.",
        features: [
            "Full MVC architecture separating Java Servlets, Data Access Objects (DAO), Beans, and dynamic JSP frontends.",
            "Member management module handling registration, profile management, active subscriptions, and renewals.",
            "Equipment tracking & maintenance log tracking availability, condition, and service scheduling.",
            "Promotions and payment checkout with automatic discount computation and transaction reporting.",
            "Hosted on GitHub at https://github.com/2024679988-sys/CSC584."
        ],
        technologies: ["Java Servlet", "JSP", "DAO Pattern", "MVC Architecture", "PostgreSQL / MySQL", "Apache Tomcat"],
        githubUrl: "https://github.com/2024679988-sys/CSC584",
        liveUrl: null,
        bgGradient: "linear-gradient(135deg, #0b1a30, #081220, #141414)"
    },
    "ai-artist": {
        title: "AI: The Artist of the Future",
        badge: "DIGITAL ART & CREATIVE AI DIRECTION",
        year: "2024 / 2025",
        rating: "Creative Direction",
        duration: "Digital Concept Artwork (PSD)",
        category: "Creative AI, Digital Compositing & Visual Design",
        imageUrl: imgPrefix + "ai-artist-future.webp",
        description: "A digital visual artwork and concept design project exploring the evolving role of Artificial Intelligence in contemporary creative expression. Authored and designed by Muhamad Amsyar Irfan bin Mohd Azmi in Adobe Photoshop (2700x3600 Ultra HD), exploring visual compositing, prompt architecture, color grading, neural aesthetics, and the relationship between autonomous generative algorithms and human intent.",
        features: [
            "2700x3600 Ultra HD master Photoshop (PSD) compositing with specialized layer styling and atmospheric lighting.",
            "Concept exploration of creative computation and future autonomous generative art systems.",
            "Crafted visual identity balancing neural generative textures with human typography and graphic design.",
            "Showcasing creative direction and digital design capabilities alongside technical software engineering."
        ],
        technologies: ["Adobe Photoshop (PSD)", "Digital Compositing", "Creative AI", "Generative Art", "Visual Design", "Typography"],
        githubUrl: null,
        liveUrl: null,
        pdfUrl: (window.location.pathname.includes('preview.html') ? "src/main/resources/static/docs/AI_The_Artist_of_the_Future_Artwork.pdf" : "docs/AI_The_Artist_of_the_Future_Artwork.pdf"),
        pdfDownloadName: "AI_The_Artist_of_the_Future_Artwork.pdf",
        bgGradient: "linear-gradient(135deg, #380d28, #1c0614, #141414)"
    },
    "nulldirection": {
        title: "NullDirection - Road Hazard Map & GPS Telemetry Platform",
        badge: "ICT602 MOBILE & CLOUD PROJECT",
        year: "2026",
        rating: "UiTM ICT602 • CS266",
        duration: "Android + Web Ops",
        category: "Flutter Mobile Architecture & Cloud Firestore",
        imageUrl: imgPrefix + "nulldirection-ui.webp",
        description: "ICT602 Mobile Technology Group Project (Group NULL): Crowdsourced road hazard reporting Android application paired with a Firebase Web Operations Console. Built with Flutter, Firebase Authentication, Cloud Firestore, and OpenStreetMap (flutter_map) for real-time GPS telemetry, reverse-geocoded location tracking, and live safety advisories.",
        features: [
            "Flutter & OpenStreetMap (flutter_map) interactive hazard map with category filters, reporter metadata, and marker deletion.",
            "Automatic 30-second GPS telemetry & reverse geocoding (Geolocator + Nominatim fallback) synced to Cloud Firestore user_positions.",
            "Quick-Fill location chips and Fill GPS coordinate resolution when reporting new road hazards.",
            "Firebase Web Operations Console (nulldirectiondb.web.app) displaying real-time hazards, live positions, and safety news advisories."
        ],
        technologies: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "OpenStreetMap", "Geolocator GPS", "Firebase Hosting"],
        githubUrl: "https://github.com/M-MECH4/NullDirection",
        liveUrl: "https://nulldirectiondb.web.app",
        bgGradient: "linear-gradient(135deg, #0a2533, #09131f, #141414)"
    }
};

const detailData = {
    'ireb-cpre': {
        category: 'CREDENTIAL // IREB GLOBAL',
        title: 'Certified Professional for Requirements Engineering (CPRE)',
        year: '23.09.2026',
        rating: 'ID #20033',
        duration: 'Foundation Level',
        roleLabel: 'Candidate',
        roleValue: 'Muhamad Amsyar Irfan Bin Mohd Azmi',
        affiliationLabel: 'Issuing Board',
        affiliationValue: 'International Requirements Engineering Board (IREB)',
        stackLabel: 'Competencies Mastered',
        listHeading: 'Certified Syllabus Domains & Outcomes:',
        imageUrl: imgPrefix + 'cpre-insignia.webp',
        fallbackImageUrl: imgPrefix + 'cpre-insignia.jpg',
        description: 'Certificate ID MY-CPREFL-2026-00056. Internationally recognized certification validating systematic requirements elicitation, conflict resolution, natural-language & model-based specification, traceability, and quality validation across enterprise software lifecycles.',
        technologies: ['Requirements Elicitation', 'IREB Standards', 'UML Modeling', 'SRS Documentation', 'Conflict Resolution', 'Verification & Validation'],
        features: [
            'Stakeholder discovery, interviewing, workshops, and contextual requirements elicitation techniques.',
            'Structured requirements documentation using standardized natural-language templates & quality criteria.',
            'Model-based requirements specification via UML use-case, activity, class, and state machine diagrams.',
            'Requirements negotiation, prioritization, conflict resolution, and end-to-end change traceability.'
        ],
        primaryAction: {
            label: 'Verify on Official IREB Registry',
            url: 'https://cpre.ireb.org/service/cpre-registry-list/20033'
        }
    },
    'uitm-cs266': {
        category: 'EDUCATION // DEGREE',
        title: 'Universiti Teknologi MARA (UiTM) Kampus Jasin',
        year: '2023 – Present',
        rating: 'CS266',
        duration: 'B.Sc. (Hons.) Info Systems',
        roleLabel: 'Degree Program',
        roleValue: 'Bachelor of Information Systems Engineering (Hons.)',
        affiliationLabel: 'Campus',
        affiliationValue: 'UiTM Cawangan Melaka, Kampus Jasin',
        stackLabel: 'Core Coursework & Stack',
        listHeading: 'Key Academic Projects & Technical Focus:',
        imageUrl: imgPrefix + 'previews/uitm-jasin.webp',
        fallbackImageUrl: imgPrefix + 'previews/uitm-jasin.jpg',
        description: 'Comprehensive honours program focused on enterprise software architecture, relational database engineering, human-computer interaction, and formal requirements engineering within full-stack systems.',
        technologies: ['Java', 'Spring Boot', 'Oracle PL/SQL', 'PostgreSQL', 'Python', 'Flutter', 'Dart', 'Firebase', 'UML'],
        features: [
            'Architected MUSTANG Car AutoSpa Management System with Oracle PL/SQL normalized schemas and Spring Boot MVC.',
            'Built PeerPrints Decentralized Campus P2P Printing Network connecting university students with campus print hosts.',
            'Designed NullDirection real-time crowdsourced road & flood hazard telemetry map with Flutter & Firebase.',
            'Earned international IREB CPRE Foundation Level certification alongside university systems coursework.'
        ],
        primaryAction: {
            label: 'Explore Built Projects',
            url: '#projects',
            isInternalHash: true
        }
    },
    'kmkp': {
        category: 'EDUCATION // PRE-UNIVERSITY',
        title: 'Kolej Matrikulasi Kejuruteraan Pahang (KMKP)',
        year: '2022 – 2023',
        rating: 'CGPA 3.50',
        duration: 'Engineering Matriculation',
        roleLabel: 'Stream',
        roleValue: 'Program Matrikulasi Kejuruteraan (KPM)',
        affiliationLabel: 'Institution',
        affiliationValue: 'Kolej Matrikulasi Kejuruteraan Pahang, Jengka',
        stackLabel: 'Foundational Disciplines',
        listHeading: 'Academic Standing & Core Modules:',
        imageUrl: imgPrefix + 'previews/kmkp.webp',
        fallbackImageUrl: imgPrefix + 'previews/kmkp.jpg',
        description: 'Fast-paced intensive pre-university engineering track under the Ministry of Education Malaysia (KPM), building strong quantitative reasoning in calculus, linear algebra, engineering physics, and algorithmic problem solving.',
        technologies: ['Engineering Mathematics', 'Engineering Physics', 'Chemistry', 'Structured Problem Solving', 'Technical Computing'],
        features: [
            'Graduated with a strong CGPA of 3.50 in the technical engineering matriculation curriculum.',
            'Completed intensive quantitative labs covering vectors, differential calculus, mechanics, and electromagnetism.',
            'Built foundational logic and scientific analytical habits preparing directly for UiTM CS266 Honours.'
        ]
    },
    'maahad': {
        category: 'EDUCATION // SECONDARY',
        title: 'Maahad Muhammadi Pasir Mas',
        year: '2018 – 2022',
        rating: 'SPM 4A 3B',
        duration: 'SMU Jayyid',
        roleLabel: 'Qualifications',
        roleValue: 'SPM (4A 3B 2C 2D) & SMU (Jayyid)',
        affiliationLabel: 'Institution',
        affiliationValue: 'Yayasan Islam Kelantan (YIK) — Pasir Mas',
        stackLabel: 'Academic & Co-Curricular Pillars',
        listHeading: 'Formative Achievements & Leadership:',
        imageUrl: imgPrefix + 'previews/maahad-muhammadi.webp',
        fallbackImageUrl: imgPrefix + 'previews/maahad-muhammadi.jpg',
        description: 'Secondary STEM and integrated Arabic-Islamic curriculum balancing pure sciences, mathematics, teamwork, and disciplined leadership inside YIK Pasir Mas.',
        technologies: ['STEM Sciences', 'Additional Mathematics', 'Arabic Language', 'Student Leadership', 'Technology Clubs'],
        features: [
            'Achieved SPM 4A 3B 2C 2D alongside Sijil Menengah Ugama (SMU) Jayyid standing.',
            'Active participation in school technology societies, academic competitions, and collaborative student programs.',
            'Developed strong written communication across Malay, English, and foundational Arabic.'
        ]
    },
    'jentayu': {
        category: 'EXPERIENCE // OPERATIONS',
        title: 'Jentayu Stesen Restaurant',
        year: 'Feb – Mar 2024',
        rating: 'Part-Time',
        duration: 'Front-of-House & Ops',
        roleLabel: 'Role',
        roleValue: 'Restaurant Operations & Customer Service',
        affiliationLabel: 'Workplace',
        affiliationValue: 'Jentayu Stesen, Pekan Pasir Mas, Kelantan',
        stackLabel: 'Operational Skills',
        listHeading: 'Key Responsibilities & Impact:',
        imageUrl: imgPrefix + 'previews/jentayu-stesen.webp',
        fallbackImageUrl: imgPrefix + 'previews/jentayu-stesen.jpg',
        description: 'Fast-paced evening hospitality and service operations near Pekan Pasir Mas during university semester break, balancing peak dinner crowds with consistent quality and teamwork.',
        technologies: ['Customer Service', 'Order Fulfillment', 'Inventory Restocking', 'Peak-Hour Pacing', 'Hygiene Standards'],
        features: [
            'Managed welcoming front-of-house customer seating, table orders, and accurate order handoffs to kitchen staff.',
            'Maintained dining floor cleanliness, beverage station readiness, and nightly closing restock checklists.',
            'Strengthened calm communication under peak evening rushes (5:00 PM – midnight shifts).'
        ]
    },
    'nts-printing': {
        category: 'EXPERIENCE // PRODUCTION',
        title: 'NTS Printing (Nur Tijari Sdn Bhd)',
        year: 'Aug – Sep 2023',
        rating: 'Part-Time',
        duration: 'Print & Client Ops',
        roleLabel: 'Role',
        roleValue: 'Print Production & Operations Assistant',
        affiliationLabel: 'Company',
        affiliationValue: 'NTS Printing, Bandar Pasir Mas, Kelantan',
        stackLabel: 'Production & Design Tools',
        listHeading: 'Production Workflow & Client Duties:',
        imageUrl: imgPrefix + 'previews/nts-printing.webp',
        fallbackImageUrl: imgPrefix + 'previews/nts-printing.jpg',
        description: 'Hands-on commercial digital, offset, and large-format print production supporting corporate, school, and walk-in clients in Pasir Mas under tight turnaround deadlines.',
        technologies: ['Digital Printing', 'Print Finishing', 'Pre-Press Formatting', 'Adobe Photoshop', 'Client Support', 'Quality Control'],
        features: [
            'Prepared print-ready layouts, color calibration checks, and document sizing prior to high-volume production runs.',
            'Assisted wide-format inkjet banner/bunting finishing, trimming, lamination, and order packaging.',
            'Consulted directly with walk-in customers on material options, artwork readiness, and delivery timelines.'
        ]
    }
};

function initNetflixModal() {
    const modalBackdrop = document.getElementById('netflix-modal');
    if (!modalBackdrop) return;

    const closeBtn = modalBackdrop.querySelector('.nf-modal-close-btn');

    // Attach triggers for Selected Work cards
    document.querySelectorAll('[data-netflix-project]').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            if (e.target.closest('a[href]')) return;
            e.preventDefault();
            const projectKey = trigger.getAttribute('data-netflix-project');
            openDetailModal('project', projectKey);
        });
    });

    // Attach triggers for Journey & Certificate cards + inspect buttons
    document.querySelectorAll('[data-detail-id]').forEach(trigger => {
        const detailType = trigger.getAttribute('data-detail-type') || 'detail';
        const detailKey = trigger.getAttribute('data-detail-id');

        trigger.addEventListener('click', (e) => {
            if (e.target.closest('a[href]')) return;
            e.preventDefault();
            openDetailModal(detailType, detailKey);
        });

        if (trigger.matches('.nf-journey-item, .nf-cert-showcase')) {
            trigger.addEventListener('keydown', (e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a[href], button')) {
                    e.preventDefault();
                    openDetailModal(detailType, detailKey);
                }
            });
        }
    });

    // Close handlers
    closeBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
            closeModal();
        }
    });

    function openDetailModal(type, key) {
        const isProject = type === 'project';
        const data = isProject ? projectData[key] : detailData[key];
        if (!data) return;

        // Hide floating hover preview cleanly when opening modal
        if (window.__hideHoverPreview) window.__hideHoverPreview();

        const banner = modalBackdrop.querySelector('.nf-modal-banner');
        const bannerImg = modalBackdrop.querySelector('#nf-modal-banner-img');
        const eyebrowEl = modalBackdrop.querySelector('.nf-modal-eyebrow');
        const titleEl = modalBackdrop.querySelector('.nf-modal-title');
        const matchEl = modalBackdrop.querySelector('.nf-modal-match');
        const yearEl = modalBackdrop.querySelector('.nf-modal-year');
        const ratingEl = modalBackdrop.querySelector('.nf-modal-rating');
        const durationEl = modalBackdrop.querySelector('.nf-modal-duration');
        const descEl = modalBackdrop.querySelector('.nf-modal-desc');
        const listTitleEl = modalBackdrop.querySelector('.nf-modal-list-heading');
        const techContainer = modalBackdrop.querySelector('.nf-modal-tech-stack');
        const featuresList = modalBackdrop.querySelector('.nf-modal-features-list');
        const roleLabelEl = modalBackdrop.querySelector('[data-modal-label="role"]');
        const roleValueEl = modalBackdrop.querySelector('[data-modal-value="role"]');
        const affLabelEl = modalBackdrop.querySelector('[data-modal-label="affiliation"]');
        const affValueEl = modalBackdrop.querySelector('[data-modal-value="affiliation"]');
        const stackLabelEl = modalBackdrop.querySelector('[data-modal-label="stack"]');

        if (bannerImg) {
            bannerImg.classList.remove('loaded');
            bannerImg.alt = data.title;
            bannerImg.onload = () => bannerImg.classList.add('loaded');
            bannerImg.onerror = () => {
                if (data.fallbackImageUrl && bannerImg.src.indexOf(data.fallbackImageUrl) === -1) {
                    bannerImg.src = data.fallbackImageUrl;
                }
            };
            bannerImg.src = data.imageUrl;
            if (bannerImg.complete && bannerImg.naturalWidth > 0) {
                bannerImg.classList.add('loaded');
            }
        }
        banner.style.background = 'linear-gradient(135deg, #2b0e14, #120a10, #141414)';

        if (eyebrowEl) {
            eyebrowEl.textContent = isProject ? `PROJECT // ${data.year}` : (data.category || 'DETAILS');
        }
        titleEl.textContent = data.title;
        if (matchEl) matchEl.style.display = 'none';
        yearEl.textContent = data.year;
        ratingEl.textContent = data.rating;
        durationEl.textContent = data.duration;
        descEl.textContent = data.description;

        if (listTitleEl) {
            listTitleEl.textContent = data.listHeading || (isProject ? 'Key System Features:' : 'Key Highlights:');
        }
        if (roleLabelEl) roleLabelEl.textContent = `${data.roleLabel || 'Lead Architect'}: `;
        if (roleValueEl) roleValueEl.textContent = data.roleValue || 'Amsyar Irfan';
        if (affLabelEl) affLabelEl.textContent = `${data.affiliationLabel || 'Affiliation'}: `;
        if (affValueEl) affValueEl.textContent = data.affiliationValue || 'Universiti Teknologi MARA (UiTM)';
        if (stackLabelEl) stackLabelEl.textContent = `${data.stackLabel || 'Technologies & Stack'}: `;

        // Render Tech / Skill Stack
        techContainer.innerHTML = '';
        (data.technologies || []).forEach(tech => {
            const pill = document.createElement('span');
            pill.className = 'nf-tag-pill';
            pill.textContent = tech;
            techContainer.appendChild(pill);
        });

        // Render Features / Highlights
        if (featuresList) {
            featuresList.innerHTML = '';
            (data.features || []).forEach(feat => {
                const li = document.createElement('li');
                li.textContent = feat;
                featuresList.appendChild(li);
            });
        }

        // Action links - dynamically render based on item metadata
        const actionsContainer = modalBackdrop.querySelector('.nf-modal-actions');
        if (actionsContainer) {
            actionsContainer.innerHTML = '';

            if (data.pdfUrl) {
                const pdfBtn = document.createElement('a');
                pdfBtn.href = data.pdfUrl;
                pdfBtn.download = data.pdfDownloadName || 'AI_The_Artist_of_the_Future_Artwork.pdf';
                pdfBtn.className = 'nf-btn nf-btn-play nf-modal-pdf-btn';
                pdfBtn.innerHTML = `
                    <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                    </svg>
                    <span>Download Artwork (PDF)</span>
                `;
                actionsContainer.appendChild(pdfBtn);
            } else {
                if (data.liveUrl) {
                    const playBtn = document.createElement('a');
                    playBtn.href = data.liveUrl;
                    playBtn.target = "_blank";
                    playBtn.rel = "noopener noreferrer";
                    playBtn.className = 'nf-btn nf-btn-play nf-modal-play-btn';
                    playBtn.innerHTML = `
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        <span>Live Demo</span>
                    `;
                    actionsContainer.appendChild(playBtn);
                }

                if (data.githubUrl) {
                    const ghBtn = document.createElement('a');
                    ghBtn.href = data.githubUrl;
                    ghBtn.target = "_blank";
                    ghBtn.rel = "noopener noreferrer";
                    ghBtn.className = 'nf-btn nf-btn-info nf-modal-github-btn';
                    ghBtn.innerHTML = `
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                        <span>View Source</span>
                    `;
                    actionsContainer.appendChild(ghBtn);
                }

                if (data.primaryAction) {
                    const actionBtn = document.createElement('a');
                    actionBtn.href = data.primaryAction.url;
                    actionBtn.className = 'nf-btn nf-btn-play';
                    if (data.primaryAction.isInternalHash) {
                        actionBtn.addEventListener('click', (ev) => {
                            ev.preventDefault();
                            closeModal();
                            const targetId = data.primaryAction.url.replace(/^#/, '');
                            if (window.__openAccordionSection) {
                                window.__openAccordionSection(targetId, true);
                            } else {
                                const targetEl = document.querySelector(data.primaryAction.url);
                                if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
                            }
                        });
                    } else {
                        actionBtn.target = "_blank";
                        actionBtn.rel = "noopener noreferrer";
                    }
                    actionBtn.innerHTML = `
                        <span>${data.primaryAction.label}</span>
                        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    `;
                    actionsContainer.appendChild(actionBtn);
                }
            }
        }

        modalBackdrop.classList.add('active');
        modalBackdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        window.__nfModalLastFocus = document.activeElement;
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        modalBackdrop.classList.remove('active');
        modalBackdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (window.__nfModalLastFocus && typeof window.__nfModalLastFocus.focus === 'function') {
            window.__nfModalLastFocus.focus();
            window.__nfModalLastFocus = null;
        }
    }

    modalBackdrop.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab' || !modalBackdrop.classList.contains('active')) return;
        const focusable = Array.from(
            modalBackdrop.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    });

    // Expose close to window for external calls
    window.closeNetflixModal = closeModal;
}

/**
 * 4. Keyboard Shortcuts (Escape closes modal)
 */
function initKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (window.closeNetflixModal) {
                window.closeNetflixModal();
            }
        }
    });
}

/**
 * 5. Interactive Hero Music Player ("Listening to: Intro by Chase Atlantic")
 */
function initHeroMusicPlayer() {
    const playBtn = document.getElementById('music-btn-play');
    const playSvg = document.getElementById('music-play-svg');
    const pauseSvg = document.getElementById('music-pause-svg');
    const soundBars = document.getElementById('music-sound-bars');
    const prevBtn = document.getElementById('music-btn-prev');
    const nextBtn = document.getElementById('music-btn-next');
    const heartBtn = document.getElementById('music-btn-heart');
    const volBtn = document.getElementById('music-btn-vol');
    const titleEl = document.getElementById('music-track-title');
    const artistEl = document.getElementById('music-track-artist');
    const currTimeEl = document.getElementById('music-curr-time');
    const totalTimeEl = document.getElementById('music-total-time');
    const progressFill = document.getElementById('music-progress-fill');
    const progressBar = document.getElementById('music-progress-bar');
    const audioElement = document.getElementById('audio-player');

    if (!playBtn || !titleEl) return;

    const DEFAULT_DURATION = 123; // 2:03 ("Intro" by Chase Atlantic)
    let isPlaying = false;
    let isMuted = false;

    function getDuration() {
        return audioElement && audioElement.duration && !isNaN(audioElement.duration)
            ? audioElement.duration
            : DEFAULT_DURATION;
    }

    function formatTime(seconds) {
        const sTotal = Math.max(0, Math.floor(seconds));
        const m = Math.floor(sTotal / 60);
        const s = sTotal % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    }

    function renderProgress() {
        const dur = getDuration();
        const curr = audioElement ? audioElement.currentTime : 0;
        if (currTimeEl) currTimeEl.textContent = formatTime(curr);
        if (totalTimeEl) totalTimeEl.textContent = formatTime(dur);
        if (progressFill) {
            const percent = dur > 0 ? Math.min(100, Math.max(0, (curr / dur) * 100)) : 0;
            progressFill.style.width = `${percent}%`;
        }
    }

    function setPlayingUI(playing) {
        isPlaying = playing;
        if (playSvg) playSvg.style.display = playing ? 'none' : 'block';
        if (pauseSvg) pauseSvg.style.display = playing ? 'block' : 'none';
        if (soundBars) soundBars.classList.toggle('paused', !playing);
    }

    if (audioElement) {
        audioElement.addEventListener('loadedmetadata', renderProgress);
        audioElement.addEventListener('timeupdate', renderProgress);
        audioElement.addEventListener('ended', () => {
            setPlayingUI(false);
            audioElement.currentTime = 0;
            renderProgress();
        });
    }

    function togglePlay() {
        if (!audioElement) return;
        if (audioElement.paused) {
            setPlayingUI(true);
            audioElement.play().catch((err) => {
                console.warn('Audio playback blocked:', err);
                setPlayingUI(false);
            });
        } else {
            audioElement.pause();
            setPlayingUI(false);
        }
    }

    function seekRelative(deltaSeconds) {
        if (!audioElement) return;
        const dur = getDuration();
        const nextTime = Math.min(dur, Math.max(0, audioElement.currentTime + deltaSeconds));
        audioElement.currentTime = nextTime;
        renderProgress();
    }

    titleEl.textContent = 'Intro';
    if (artistEl) artistEl.textContent = 'Chase Atlantic';

    playBtn.addEventListener('click', togglePlay);
    if (prevBtn) prevBtn.addEventListener('click', () => seekRelative(-10));
    if (nextBtn) nextBtn.addEventListener('click', () => seekRelative(10));

    if (heartBtn) {
        heartBtn.addEventListener('click', () => {
            heartBtn.classList.toggle('liked');
        });
    }

    if (volBtn) {
        volBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            volBtn.style.opacity = isMuted ? '0.4' : '1';
            if (audioElement) audioElement.muted = isMuted;
        });
    }

    if (progressBar) {
        progressBar.addEventListener('click', (e) => {
            if (!audioElement) return;
            const rect = progressBar.getBoundingClientRect();
            const fraction = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            audioElement.currentTime = fraction * getDuration();
            renderProgress();
        });
    }

    setPlayingUI(false);
    renderProgress();
}

/**
 * 7. Interactive Starfield & Shooting Comets Canvas (Squidwardcodes-inspired)
 */
function initStarfieldAndComets() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.parentElement ? canvas.parentElement.offsetWidth : window.innerWidth;
    let height = canvas.parentElement ? canvas.parentElement.offsetHeight : window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const starCount = isMobile ? 35 : 75;
    const stars = [];

    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.22,
            vy: (Math.random() - 0.5) * 0.22,
            size: Math.random() * 1.5 + 0.8,
            alpha: Math.random() * 0.5 + 0.3,
            twinkleSpeed: Math.random() * 0.02 + 0.008,
            twinkleDir: Math.random() > 0.5 ? 1 : -1
        });
    }

    // Shooting Comets
    const comets = [];
    function spawnComet() {
        const startX = Math.random() * (width * 0.7);
        const startY = Math.random() * (height * 0.3);
        const length = Math.random() * 100 + 80;
        const speed = Math.random() * 7 + 9;
        const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.2; // ~45 degrees diagonal

        comets.push({
            x: startX,
            y: startY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            length: length,
            opacity: 1,
            decay: Math.random() * 0.015 + 0.018,
            size: Math.random() * 1.5 + 1.2
        });
    }

    // Silky Continuous Starry Night Sky Ribbons, Gentle Golden Motes & Subtle Flowing Wisps (Light Mode)
    const moteCount = isMobile ? 10 : 18;
    const lightMotes = [];
    for (let i = 0; i < moteCount; i++) {
        lightMotes.push({
            x: (0.08 + Math.random() * 0.86) * width,
            y: (0.08 + Math.random() * 0.56) * height,
            r: Math.random() * 11 + 6,
            phase: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.014 + 0.008,
            driftX: (Math.random() - 0.5) * 0.14
        });
    }

    const wispPalette = [
        'rgba(46, 102, 171, 0.24)',
        'rgba(91, 148, 202, 0.26)',
        'rgba(255, 250, 232, 0.36)',
        'rgba(244, 196, 78, 0.24)'
    ];
    const wispCount = isMobile ? 12 : 24;
    const skyWisps = [];
    for (let i = 0; i < wispCount; i++) {
        skyWisps.push({
            x: Math.random() * width,
            y: (0.14 + Math.random() * 0.50) * height,
            len: Math.random() * 16 + 22,
            thick: Math.random() * 1.4 + 2.4,
            speed: Math.random() * 0.18 + 0.14,
            color: wispPalette[i % wispPalette.length],
            phase: Math.random() * Math.PI * 2
        });
    }

    let nextCometTime = Date.now() + 2000;

    let mouseX = -9999;
    let mouseY = -9999;
    const heroSection = document.getElementById('hero') || window;
    heroSection.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    });

    heroSection.addEventListener('mouseleave', () => {
        mouseX = -9999;
        mouseY = -9999;
    });

    let frameTime = 0;
    function renderLightStarryNight() {
        frameTime += 0.0075;
        ctx.save();

        const skyStreams = [
            {
                yRatio: 0.27,
                amp: 30,
                lift: 110,
                freq: 0.0026,
                speed: 0.92,
                rim: [
                    'rgba(30, 77, 140, 0)',
                    'rgba(46, 102, 171, 0.24)',
                    'rgba(91, 148, 202, 0.26)',
                    'rgba(244, 196, 78, 0.22)',
                    'rgba(244, 196, 78, 0)'
                ],
                veilTop: 'rgba(91, 148, 202, 0)',
                veilMid: 'rgba(91, 148, 202, 0.08)',
                veilRim: 'rgba(46, 102, 171, 0.14)'
            },
            {
                yRatio: 0.41,
                amp: 24,
                lift: 95,
                freq: 0.0033,
                speed: -0.74,
                rim: [
                    'rgba(212, 148, 26, 0)',
                    'rgba(244, 196, 78, 0.26)',
                    'rgba(255, 250, 232, 0.34)',
                    'rgba(46, 102, 171, 0.22)',
                    'rgba(30, 77, 140, 0)'
                ],
                veilTop: 'rgba(244, 196, 78, 0)',
                veilMid: 'rgba(244, 196, 78, 0.07)',
                veilRim: 'rgba(91, 148, 202, 0.11)'
            }
        ];

        const segs = isMobile ? 16 : 28;
        skyStreams.forEach((stream) => {
            const baseY = height * stream.yRatio;
            const pts = [];
            for (let i = 0; i <= segs; i++) {
                const px = (i / segs) * width;
                let py = baseY
                    + Math.sin(px * stream.freq + frameTime * stream.speed) * stream.amp
                    + Math.cos(px * stream.freq * 0.58 - frameTime * 0.6) * (stream.amp * 0.48);
                if (mouseX > -1000) {
                    const md = Math.hypot(px - mouseX, py - mouseY);
                    if (md < 180) {
                        py -= ((180 - md) / 180) * 14;
                    }
                }
                pts.push({ x: px, y: py });
            }

            // 1. Soft painterly sky ribbon veil (continuous polygon, zero dashes)
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 0; i < pts.length - 1; i++) {
                const mx = (pts[i].x + pts[i + 1].x) * 0.5;
                const my = (pts[i].y + pts[i + 1].y) * 0.5;
                ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
            }
            ctx.lineTo(width, pts[pts.length - 1].y);
            ctx.lineTo(width, Math.max(0, baseY - stream.lift));
            ctx.lineTo(0, Math.max(0, baseY - stream.lift));
            ctx.closePath();

            const veilGrad = ctx.createLinearGradient(0, Math.max(0, baseY - stream.lift), 0, baseY + stream.amp);
            veilGrad.addColorStop(0, stream.veilTop);
            veilGrad.addColorStop(0.55, stream.veilMid);
            veilGrad.addColorStop(1, stream.veilRim);
            ctx.fillStyle = veilGrad;
            ctx.fill();

            // 2. Feathered multi-pass silky brush rim
            const rimGrad = ctx.createLinearGradient(0, 0, width, 0);
            rimGrad.addColorStop(0, stream.rim[0]);
            rimGrad.addColorStop(0.24, stream.rim[1]);
            rimGrad.addColorStop(0.52, stream.rim[2]);
            rimGrad.addColorStop(0.78, stream.rim[3]);
            rimGrad.addColorStop(1, stream.rim[4]);

            [42, 16, 4.5].forEach((lw, idx) => {
                ctx.beginPath();
                ctx.moveTo(pts[0].x, pts[0].y);
                for (let i = 0; i < pts.length - 1; i++) {
                    const mx = (pts[i].x + pts[i + 1].x) * 0.5;
                    const my = (pts[i].y + pts[i + 1].y) * 0.5;
                    ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
                }
                ctx.lineTo(width, pts[pts.length - 1].y);
                ctx.strokeStyle = rimGrad;
                ctx.lineWidth = lw;
                ctx.lineCap = 'round';
                ctx.globalAlpha = idx === 0 ? 0.34 : (idx === 1 ? 0.52 : 0.72);
                ctx.stroke();
            });
            ctx.globalAlpha = 1;
        });

        // 3. Calm floating Van Gogh sky brushstroke wisps following smooth wind current
        skyWisps.forEach((w) => {
            const flow = Math.sin(w.x * 0.0032 + frameTime * 0.8 + w.phase) * 0.24;
            w.x += Math.cos(flow) * w.speed;
            w.y += Math.sin(flow) * w.speed * 0.45;
            if (w.x > width + 40) w.x = -35;
            if (w.y < 30) w.y = height * 0.55;
            if (w.y > height * 0.72) w.y = height * 0.16;

            const half = w.len * 0.5;
            const x0 = w.x - Math.cos(flow) * half;
            const y0 = w.y - Math.sin(flow) * half;
            const x1 = w.x + Math.cos(flow) * half;
            const y1 = w.y + Math.sin(flow) * half;
            const cx = w.x + Math.cos(flow + 1.57) * 3.0;
            const cy = w.y + Math.sin(flow + 1.57) * 3.0;

            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.quadraticCurveTo(cx, cy, x1, y1);
            ctx.strokeStyle = w.color;
            ctx.lineWidth = w.thick;
            ctx.lineCap = 'round';
            ctx.stroke();
        });

        // 4. Soft radial golden-cream starlight motes (no stroked rings)
        lightMotes.forEach((m) => {
            m.phase += m.speed;
            m.x += m.driftX;
            if (m.x < -20) m.x = width + 18;
            if (m.x > width + 20) m.x = -18;

            const pulse = 0.72 + Math.sin(m.phase) * 0.24;
            const rad = m.r * (0.94 + Math.sin(m.phase) * 0.08);
            const grad = ctx.createRadialGradient(m.x, m.y, 0.5, m.x, m.y, rad);
            grad.addColorStop(0, `rgba(255, 250, 224, ${0.92 * pulse})`);
            grad.addColorStop(0.42, `rgba(244, 196, 78, ${0.44 * pulse})`);
            grad.addColorStop(1, 'rgba(212, 148, 26, 0)');
            ctx.beginPath();
            ctx.arc(m.x, m.y, rad, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();
        });

        ctx.restore();
    }

    let spaceAuroraTime = 0;
    function renderSpaceAuroraCurtains() {
        spaceAuroraTime += 0.0085;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        const ribbons = [
            {
                yRatio: 0.24,
                amp: 34,
                lift: 135,
                freq: 0.0028,
                speed: 1.0,
                rim: ['rgba(20, 184, 166, 0)', 'rgba(45, 212, 191, 0.28)', 'rgba(56, 189, 248, 0.22)', 'rgba(139, 92, 246, 0.18)', 'rgba(139, 92, 246, 0)'],
                veilTop: 'rgba(20, 184, 166, 0)',
                veilMid: 'rgba(45, 212, 191, 0.11)',
                veilRim: 'rgba(56, 189, 248, 0.18)'
            },
            {
                yRatio: 0.34,
                amp: 28,
                lift: 115,
                freq: 0.0036,
                speed: -0.78,
                rim: ['rgba(139, 92, 246, 0)', 'rgba(139, 92, 246, 0.22)', 'rgba(229, 9, 20, 0.24)', 'rgba(244, 63, 94, 0.16)', 'rgba(229, 9, 20, 0)'],
                veilTop: 'rgba(139, 92, 246, 0)',
                veilMid: 'rgba(139, 92, 246, 0.09)',
                veilRim: 'rgba(229, 9, 20, 0.15)'
            }
        ];

        ribbons.forEach((rib) => {
            const baseY = height * rib.yRatio;
            const segs = isMobile ? 16 : 28;
            const pts = [];
            for (let i = 0; i <= segs; i++) {
                const px = (i / segs) * width;
                const py = baseY
                    + Math.sin(px * rib.freq + spaceAuroraTime * rib.speed) * rib.amp
                    + Math.cos(px * rib.freq * 0.55 - spaceAuroraTime * 0.65) * (rib.amp * 0.52);
                pts.push({ x: px, y: py });
            }

            // 1. Upward fading curtain veil (smooth continuous polygon, zero vertical stripes)
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 0; i < pts.length - 1; i++) {
                const mx = (pts[i].x + pts[i + 1].x) * 0.5;
                const my = (pts[i].y + pts[i + 1].y) * 0.5;
                ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
            }
            ctx.lineTo(width, pts[pts.length - 1].y);
            ctx.lineTo(width, Math.max(0, baseY - rib.lift));
            ctx.lineTo(0, Math.max(0, baseY - rib.lift));
            ctx.closePath();

            const veilGrad = ctx.createLinearGradient(0, Math.max(0, baseY - rib.lift), 0, baseY + rib.amp);
            veilGrad.addColorStop(0, rib.veilTop);
            veilGrad.addColorStop(0.55, rib.veilMid);
            veilGrad.addColorStop(1, rib.veilRim);
            ctx.fillStyle = veilGrad;
            ctx.fill();

            // 2. Soft feathered glowing wave rim (multi-pass translucent strokes)
            const rimGrad = ctx.createLinearGradient(0, 0, width, 0);
            rimGrad.addColorStop(0, rib.rim[0]);
            rimGrad.addColorStop(0.28, rib.rim[1]);
            rimGrad.addColorStop(0.55, rib.rim[2]);
            rimGrad.addColorStop(0.80, rib.rim[3]);
            rimGrad.addColorStop(1, rib.rim[4]);

            [46, 20, 6].forEach((lw, idx) => {
                ctx.beginPath();
                ctx.moveTo(pts[0].x, pts[0].y);
                for (let i = 0; i < pts.length - 1; i++) {
                    const mx = (pts[i].x + pts[i + 1].x) * 0.5;
                    const my = (pts[i].y + pts[i + 1].y) * 0.5;
                    ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
                }
                ctx.lineTo(width, pts[pts.length - 1].y);
                ctx.strokeStyle = rimGrad;
                ctx.lineWidth = lw;
                ctx.lineCap = 'round';
                ctx.globalAlpha = idx === 0 ? 0.35 : (idx === 1 ? 0.55 : 0.72);
                ctx.stroke();
            });
            ctx.globalAlpha = 1;
        });

        ctx.restore();
    }

    function render() {
        ctx.clearRect(0, 0, width, height);

        if (document.documentElement.getAttribute('data-theme') === 'light') {
            renderLightStarryNight();
            requestAnimationFrame(render);
            return;
        }

        // 0. Subtle Space Aurora Curtains (Dark Outer Space Mode)
        renderSpaceAuroraCurtains();

        // 1. Render & Update Stars (Dark Outer Space Mode)
        stars.forEach(star => {
            star.x += star.vx;
            star.y += star.vy;

            // Twinkle effect
            star.alpha += star.twinkleSpeed * star.twinkleDir;
            if (star.alpha >= 0.85) star.twinkleDir = -1;
            if (star.alpha <= 0.2) star.twinkleDir = 1;

            // Mouse proximity gentle interaction
            const dx = mouseX - star.x;
            const dy = mouseY - star.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.1 && dist < 110) {
                const force = (110 - dist) / 110;
                star.x -= (dx / dist) * force * 1.2;
                star.y -= (dy / dist) * force * 1.2;
            }

            if (star.x < 0) star.x = width;
            if (star.x > width) star.x = 0;
            if (star.y < 0) star.y = height;
            if (star.y > height) star.y = 0;

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            ctx.fill();
        });

        // 2. Spawn and Render Shooting Comets
        const now = Date.now();
        if (now >= nextCometTime) {
            spawnComet();
            nextCometTime = now + Math.random() * 4000 + 3500;
        }

        for (let i = comets.length - 1; i >= 0; i--) {
            const c = comets[i];
            c.x += c.vx;
            c.y += c.vy;
            c.opacity -= c.decay;

            if (c.opacity <= 0 || c.x > width + 100 || c.y > height + 100) {
                comets.splice(i, 1);
                continue;
            }

            const tailX = c.x - (c.vx * (c.length / 10));
            const tailY = c.y - (c.vy * (c.length / 10));

            const gradient = ctx.createLinearGradient(tailX, tailY, c.x, c.y);
            gradient.addColorStop(0, 'rgba(255, 77, 77, 0)');
            gradient.addColorStop(0.7, `rgba(255, 200, 200, ${c.opacity * 0.4})`);
            gradient.addColorStop(1, `rgba(255, 255, 255, ${c.opacity})`);

            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(c.x, c.y);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = c.size;
            ctx.lineCap = 'round';
            ctx.stroke();

            // Comet Head Glow
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.size * 1.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${c.opacity})`;
            ctx.shadowColor = 'rgba(229, 9, 20, 0.8)';
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        requestAnimationFrame(render);
    }

    render();

    window.addEventListener('resize', () => {
        if (!canvas.parentElement) return;
        width = canvas.parentElement.offsetWidth || window.innerWidth;
        height = canvas.parentElement.offsetHeight || window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    });
}

/**
 * 8. Interactive Planet Cursor Parallax Tilt
 */
function initPlanetParallax() {
    const hero = document.getElementById('hero');
    const planet = document.getElementById('hero-planet-wrap');
    const moon = document.getElementById('hero-moon-wrap');
    const backdrop = document.getElementById('hero-starry-backdrop');
    if (!hero || (!planet && !moon)) return;

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const moveX = ((mouseX - centerX) / centerX) * -18;
        const moveY = ((mouseY - centerY) / centerY) * -14;

        [planet, moon].forEach(el => {
            if (!el) return;
            el.style.setProperty('--px', `${moveX.toFixed(1)}px`);
            el.style.setProperty('--py', `${moveY.toFixed(1)}px`);
        });
        if (backdrop) {
            backdrop.style.setProperty('--bx', `${(moveX * 0.35).toFixed(1)}px`);
            backdrop.style.setProperty('--by', `${(moveY * 0.35).toFixed(1)}px`);
        }
    });

    hero.addEventListener('mouseleave', () => {
        [planet, moon].forEach(el => {
            if (!el) return;
            el.style.setProperty('--px', '0px');
            el.style.setProperty('--py', '0px');
        });
        if (backdrop) {
            backdrop.style.setProperty('--bx', '0px');
            backdrop.style.setProperty('--by', '0px');
        }
    });
}

/**
 * 9. Mobile Bottom Navigation Active Scroll Spy
 */
function initMobileNav() {
    const mobileNavItems = document.querySelectorAll('.nf-mobile-nav-item');
    if (!mobileNavItems.length) return;

    const sections = [
        { id: 'contact', nav: 'contact' },
        { id: 'study', nav: 'study' },
        { id: 'certificates', nav: 'certs' },
        { id: 'projects', nav: 'projects' },
        { id: 'hero', nav: 'home' }
    ];

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 220;
        let current = 'home';
        for (const sec of sections) {
            const el = document.getElementById(sec.id);
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY;
                if (scrollPos >= top) {
                    current = sec.nav;
                    break;
                }
            }
        }
        mobileNavItems.forEach(item => {
            if (item.getAttribute('data-nav') === current) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }, { passive: true });
}


/**
 * 10. Desktop Navbar Active Section Highlight
 */
function initDesktopNavSpy() {
    const navLinks = Array.from(document.querySelectorAll('.nf-navbar .nf-nav-item a[href^="#"]'));
    if (!navLinks.length) return;

    const targets = navLinks
        .map((link) => {
            const id = link.getAttribute('href').slice(1);
            const el = id ? document.getElementById(id) : null;
            return el ? { link, el } : null;
        })
        .filter(Boolean);

    function updateActive() {
        const scrollPos = window.scrollY + 220;
        let current = targets[0];
        for (const t of targets) {
            const top = t.el.getBoundingClientRect().top + window.scrollY;
            if (scrollPos >= top) {
                current = t;
            }
        }
        targets.forEach((t) => {
            t.link.classList.toggle('active', t === current);
        });
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
}


/**
 * 10. Layor Salami Dual-State Custom Cursor & Refined Ambient Glow
 */
/**
 * 10. Layor Salami Dual-State Custom Cursor & Anonymous Collaborative Pointer
 */
/**
 * 10. Layor Salami Dual-State Custom Cursor & Anonymous Collaborative Pointer
 */
function initLayorCursor() {
    const curGlow = document.getElementById('cur') || document.querySelector('.nf-cursor-glow');
    const curDot = document.getElementById('cursor-dot');
    const curRing = document.getElementById('cursor-ring');
    const curAnon = document.getElementById('anon-cursor');
    const curText = curRing ? curRing.querySelector('.custom-cursor-text') : null;
    const projectsSec = document.getElementById('projects');

    if (!curDot || !curRing) return;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let isVisible = false;

    window.addEventListener('pointermove', (e) => {
        // If it's a touch screen tap, ignore custom cursor
        if (e.pointerType === 'touch') return;

        if (!isVisible) {
            isVisible = true;
            document.documentElement.classList.add('custom-cursor-active');
        }
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Check if cursor is currently above the Selected Work section
        let isBeforeWork = true;
        if (projectsSec) {
            const rect = projectsSec.getBoundingClientRect();
            if (rect.top <= 60 || e.clientY >= rect.top) {
                isBeforeWork = false;
            }
        }

        if (isBeforeWork && curAnon) {
            // Above Selected Work: Show Anonymous collaborative cursor
            curAnon.style.opacity = '1';
            curAnon.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
            curDot.style.opacity = '0';
            curRing.style.opacity = '0';
            if (curGlow) {
                curGlow.style.opacity = '0.9';
                curGlow.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
            }
        } else {
            // In Selected Work and below: Show Layor Salami dot + spring follower ring
            if (curAnon) curAnon.style.opacity = '0';
            curDot.style.opacity = '1';
            curRing.style.opacity = '1';
            curDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
            if (curGlow) {
                curGlow.style.opacity = '0.9';
                curGlow.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
            }

            // Check hover target
            const target = e.target;
            const certTarget = target.closest('#certificates .nf-cert-showcase, #certificates .nf-cert-card, #certificates a');
            const socialTarget = target.closest('#socials .nf-standard-card, #socials .nf-social-card, #socials a');
            const workTarget = target.closest('.work-card, .work-card-wrapper, .nf-top10-item, .media-scroll');
            const journeyTarget = target.closest('.nf-journey-item[data-detail-id]');
            const accordionTarget = target.closest('.nf-section-trigger');
            const linkTarget = target.closest('a, button, input, textarea, .nf-nav-item, .pill-link, [role="button"]');

            if (certTarget) {
                // Certificates: show VERIFY
                curRing.classList.add('cursor-verify');
                curRing.classList.remove('cursor-card', 'cursor-hover');
                curDot.style.opacity = '0';
                if (curText) curText.textContent = 'VERIFY';
            } else if (journeyTarget) {
                // Journey items: show DETAILS (wide pill)
                curRing.classList.add('cursor-verify');
                curRing.classList.remove('cursor-card', 'cursor-hover');
                curDot.style.opacity = '0';
                if (curText) curText.textContent = 'DETAILS';
            } else if (accordionTarget) {
                const sec = accordionTarget.closest('.nf-accordion-section');
                const isOpen = sec && sec.classList.contains('is-open');
                curRing.classList.add('cursor-verify');
                curRing.classList.remove('cursor-card', 'cursor-hover');
                curDot.style.opacity = '0';
                if (curText) curText.textContent = isOpen ? 'CLOSE' : 'OPEN';
            } else if (socialTarget || workTarget) {
                // Social Media or Selected Work: show VIEW
                curRing.classList.add('cursor-card');
                curRing.classList.remove('cursor-verify', 'cursor-hover');
                curDot.style.opacity = '0';
                if (curText) curText.textContent = 'VIEW';
            } else if (linkTarget) {
                // Regular interactive element
                curRing.classList.add('cursor-hover');
                curRing.classList.remove('cursor-card', 'cursor-verify');
                curDot.style.opacity = '0';
                if (curText) curText.textContent = '';
            } else {
                // Default small follower
                curRing.classList.remove('cursor-hover', 'cursor-card', 'cursor-verify');
                if (curText) curText.textContent = '';
            }
        }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        isVisible = false;
        document.documentElement.classList.remove('custom-cursor-active');
        if (curAnon) curAnon.style.opacity = '0';
        curDot.style.opacity = '0';
        curRing.style.opacity = '0';
        if (curGlow) curGlow.style.opacity = '0';
    });

    // Smooth spring/lerp frame loop for the follower ring
    function renderLoop() {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        curRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
        requestAnimationFrame(renderLoop);
    }
    requestAnimationFrame(renderLoop);
}

/**
 * 11. Secure Contact Form Submission (/api/contact)
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('contact-status');
    const submitBtn = document.getElementById('contact-submit-btn');
    if (!form || !statusEl || !submitBtn) return;

    const btnTextEl = submitBtn.querySelector('.nf-contact-submit-label');
    const loadedAt = Date.now();
    let isSubmitting = false;

    function showStatus(type, message) {
        statusEl.textContent = message;
        statusEl.className = `nf-contact-status is-visible ${type === 'success' ? 'is-success' : 'is-error'}`;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);
        const payload = {
            name: String(formData.get('name') || '').trim(),
            email: String(formData.get('email') || '').trim(),
            subject: String(formData.get('subject') || '').trim(),
            message: String(formData.get('message') || '').trim(),
            website: String(formData.get('website') || ''),
            _loadedAt: loadedAt,
        };

        isSubmitting = true;
        submitBtn.disabled = true;
        if (btnTextEl) btnTextEl.textContent = 'Transmitting...';
        statusEl.className = 'nf-contact-status';
        statusEl.textContent = '';

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                showStatus(
                    'error',
                    data.error || 'Could not send message. Please email amsyarirfan2005@gmail.com directly.'
                );
                return;
            }

            showStatus(
                'success',
                data.message || 'Message dispatched! Thank you for reaching out to Amsyar Irfan.'
            );
            form.reset();
        } catch {
            showStatus(
                'error',
                'Network error while sending. Please check your connection or email amsyarirfan2005@gmail.com.'
            );
        } finally {
            isSubmitting = false;
            submitBtn.disabled = false;
            if (btnTextEl) btnTextEl.textContent = 'Transmit Message';
        }
    });
}

/**
 * 12. Hero Tech Stack Move-and-Stop Marquee (Fikri-Ilham Brand Strip Style)
 */
function initTechMarquee() {
    const row = document.querySelector('.nf-hero-tech-row');
    const track = row ? row.querySelector('.nf-tech-marquee-track') : null;
    if (!row || !track || track.dataset.cloned === '1') return;

    const tiles = Array.from(track.children);
    tiles.forEach((tile) => {
        const clone = tile.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    });
    track.dataset.cloned = '1';

    // Touch devices: tap to pause/resume movement; desktop pauses automatically via CSS :hover
    row.addEventListener('click', (e) => {
        if (window.matchMedia('(hover: none)').matches || e.pointerType === 'touch') {
            row.classList.toggle('is-paused');
        }
    });
}

/**
 * 13. Ease-In / Ease-Out Scroll Reveal Observer (ItuAku style)
 */
function initScrollReveals() {
    const revealEls = Array.from(document.querySelectorAll('.nf-reveal'));
    if (!revealEls.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
}

/**
 * 14. Floating Cursor-Following Hover Image Reveal (Desktop pointer devices)
 */
function initHoverImagePreview() {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    let previewEl = document.getElementById('nf-hover-preview');
    if (!previewEl) {
        previewEl = document.createElement('div');
        previewEl.id = 'nf-hover-preview';
        previewEl.className = 'nf-hover-preview';
        previewEl.setAttribute('aria-hidden', 'true');
        previewEl.innerHTML = `
            <img class="nf-hover-preview-img" alt="" decoding="async">
            <div class="nf-hover-preview-caption">
                <div>
                    <span class="nf-hover-preview-kicker"></span>
                    <span class="nf-hover-preview-title"></span>
                </div>
                <span class="nf-hover-preview-badge"></span>
            </div>
        `;
        document.body.appendChild(previewEl);
    }

    const previewImg = previewEl.querySelector('.nf-hover-preview-img');
    const kickerEl = previewEl.querySelector('.nf-hover-preview-kicker');
    const titleEl = previewEl.querySelector('.nf-hover-preview-title');
    const badgeEl = previewEl.querySelector('.nf-hover-preview-badge');

    let isHovering = false;
    let currentTrigger = null;
    let targetX = -500;
    let targetY = -500;
    let curX = -500;
    let curY = -500;
    let rafId = null;

    function updatePosition(clientX, clientY) {
        const previewW = 310;
        const previewH = 194;
        const gap = 26;
        let x = clientX + gap;
        let y = clientY - previewH * 0.45;

        if (x + previewW > window.innerWidth - 16) {
            x = clientX - previewW - gap;
        }
        if (y < 16) y = 16;
        if (y + previewH > window.innerHeight - 16) {
            y = window.innerHeight - previewH - 16;
        }
        targetX = x;
        targetY = y;
        if (curX < -200) {
            curX = targetX;
            curY = targetY;
        }
    }

    function tick() {
        curX += (targetX - curX) * 0.18;
        curY += (targetY - curY) * 0.18;
        const scale = isHovering ? 1 : 0.9;
        previewEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(${scale})`;

        if (isHovering || Math.abs(targetX - curX) > 0.4 || Math.abs(targetY - curY) > 0.4) {
            rafId = requestAnimationFrame(tick);
        } else {
            rafId = null;
        }
    }

    function showPreview(trigger, clientX, clientY) {
        const imgUrl = trigger.getAttribute('data-hover-image');
        if (!imgUrl) return;
        const modal = document.getElementById('netflix-modal');
        if (modal && modal.classList.contains('active')) return;

        currentTrigger = trigger;
        if (previewImg.getAttribute('src') !== imgUrl) {
            previewImg.src = imgUrl;
        }
        kickerEl.textContent = trigger.getAttribute('data-hover-kicker') || 'PREVIEW';
        titleEl.textContent = trigger.getAttribute('data-hover-title') || '';
        badgeEl.textContent = trigger.getAttribute('data-hover-badge') || 'VIEW';

        updatePosition(clientX, clientY);
        isHovering = true;
        previewEl.classList.add('active');
        if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function hidePreview() {
        isHovering = false;
        currentTrigger = null;
        previewEl.classList.remove('active');
    }

    window.__hideHoverPreview = hidePreview;

    document.addEventListener('pointerover', (e) => {
        if (e.pointerType === 'touch') return;
        const trigger = e.target.closest('[data-hover-image]');
        if (!trigger || trigger === currentTrigger) return;
        const parentSec = trigger.classList.contains('nf-section-trigger') ? trigger.closest('.nf-accordion-section') : null;
        if (parentSec && parentSec.classList.contains('is-open')) return;
        showPreview(trigger, e.clientX, e.clientY);
    }, { passive: true });

    document.addEventListener('pointermove', (e) => {
        if (!isHovering || e.pointerType === 'touch') return;
        updatePosition(e.clientX, e.clientY);
        if (!rafId) rafId = requestAnimationFrame(tick);
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
        if (!currentTrigger) return;
        const next = e.relatedTarget;
        if (!next || !currentTrigger.contains(next)) {
            const nextTrigger = next ? next.closest('[data-hover-image]') : null;
            if (!nextTrigger) hidePreview();
        }
    }, { passive: true });

    window.addEventListener('scroll', hidePreview, { passive: true });
}

/**
 * 15. Theme Switcher (Outer Space Dark <-> Van Gogh Starry Night Light, System Default)
 */
function initThemeSwitcher() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const planetBtn = document.getElementById('hero-planet-wrap');
    const moonBtn = document.getElementById('hero-moon-wrap');
    const metaTheme = document.getElementById('meta-theme-color');
    const mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

    function getActiveTheme() {
        return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    }

    function applyTheme(theme, persistManual) {
        const normalized = theme === 'light' ? 'light' : 'dark';
        const isLight = normalized === 'light';
        document.documentElement.setAttribute('data-theme', normalized);
        if (persistManual) {
            try { localStorage.setItem('mechaa_theme', normalized); } catch (e) {}
        }
        if (metaTheme) {
            metaTheme.setAttribute('content', isLight ? '#F3EFE2' : '#060606');
        }
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
            const label = toggleBtn.querySelector('.nf-theme-toggle-label');
            if (label) label.textContent = isLight ? 'Light' : 'Dark';
            toggleBtn.title = isLight
                ? 'Light theme active — Click for Dark'
                : 'Dark theme active — Click for Light';
        }
        if (planetBtn) {
            planetBtn.setAttribute('aria-hidden', isLight ? 'true' : 'false');
            planetBtn.setAttribute('tabindex', isLight ? '-1' : '0');
        }
        if (moonBtn) {
            moonBtn.setAttribute('aria-hidden', isLight ? 'false' : 'true');
            moonBtn.setAttribute('tabindex', isLight ? '0' : '-1');
        }
    }

    function toggleTheme() {
        const next = getActiveTheme() === 'light' ? 'dark' : 'light';
        applyTheme(next, true);
    }

    // Sync button UI with initial hydrated theme (which respected system preference if unsaved)
    applyTheme(getActiveTheme(), false);

    [toggleBtn, planetBtn, moonBtn].forEach(el => {
        if (!el) return;
        el.addEventListener('click', toggleTheme);
        if (el !== toggleBtn) {
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleTheme();
                }
            });
        }
    });

    if (mql && typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', (e) => {
            let saved = null;
            try { saved = localStorage.getItem('mechaa_theme'); } catch (err) {}
            if (!saved) {
                applyTheme(e.matches ? 'light' : 'dark', false);
            }
        });
    }
}

/**
 * 16. Strict Single-Open Indexed Accordion Sections + Auto-Expand Navigation
 */
function initSectionAccordions() {
    const sections = Array.from(document.querySelectorAll('.nf-accordion-section'));
    if (!sections.length) return;

    function closeSection(sec) {
        sec.classList.remove('is-overflow-visible');
        sec.classList.remove('is-open');
        const trigger = sec.querySelector('.nf-section-trigger');
        const pill = sec.querySelector('.nf-section-state-pill');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
        if (pill) pill.textContent = 'Hover summary • Open';
    }

    function openSection(sec) {
        // Strict single-open: collapse every sibling first
        sections.forEach(other => {
            if (other !== sec && other.classList.contains('is-open')) {
                closeSection(other);
            }
        });

        sec.classList.add('is-open');
        const trigger = sec.querySelector('.nf-section-trigger');
        const pill = sec.querySelector('.nf-section-state-pill');
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
        if (pill) pill.textContent = 'Click to collapse';

        if (window.__hideHoverPreview) window.__hideHoverPreview();

        // Mark any nested .nf-reveal cards inside the newly expanded section visible smoothly
        sec.querySelectorAll('.nf-reveal').forEach(r => r.classList.add('visible'));

        if (window.__refreshCarousels) {
            requestAnimationFrame(() => window.__refreshCarousels());
            setTimeout(() => { if (window.__refreshCarousels) window.__refreshCarousels(); }, 350);
            setTimeout(() => { if (window.__refreshCarousels) window.__refreshCarousels(); }, 650);
        }

        clearTimeout(sec.__overflowTimer);
        sec.__overflowTimer = setTimeout(() => {
            if (sec.classList.contains('is-open')) {
                sec.classList.add('is-overflow-visible');
            }
        }, 620);
    }

    sections.forEach(sec => {
        const trigger = sec.querySelector('.nf-section-trigger');
        if (!trigger) return;

        trigger.addEventListener('click', () => {
            if (sec.classList.contains('is-open')) {
                closeSection(sec);
            } else {
                openSection(sec);
            }
        });
    });

    function openById(id, shouldScroll) {
        if (!id) return false;
        const targetSec = document.getElementById(id);
        if (!targetSec) return false;
        if (targetSec.classList.contains('nf-accordion-section')) {
            openSection(targetSec);
        }
        if (shouldScroll) {
            requestAnimationFrame(() => {
                const top = targetSec.getBoundingClientRect().top + window.scrollY - 82;
                window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
            });
        }
        return true;
    }

    window.__openAccordionSection = openById;

    // Auto-expand target section whenever user clicks navbar, mobile nav, or hero/footer anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const targetId = href.slice(1);
        const sec = document.getElementById(targetId);
        if (sec && sec.classList.contains('nf-accordion-section')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                openById(targetId, true);
                if (history && history.replaceState) {
                    history.replaceState(null, '', href);
                }
            });
        }
    });

    // Respect URL hash on initial load if linking directly to a section
    if (window.location.hash && window.location.hash.length > 1) {
        openById(window.location.hash.slice(1), false);
    }
}

