/**
 * MECHAA - Interactive Netflix Engine
 * Controls carousels, modal preview dialogs, navbar transitions, and audio cues.
 */

function initAllNetflixApp() {
    initNavbarScroll();
    initCarousels();
    initNetflixModal();
    initKeyboardShortcuts();
    initHangingIdCard();
    initHeroMusicPlayer();
    initStarfieldAndComets();
    initPlanetParallax();
    initMobileNav();
    initAmbientCursorGlow();
    initLayorCursor();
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

    carousels.forEach(carousel => {
        const track = carousel.querySelector('.nf-carousel-track');
        const prevBtn = carousel.querySelector('.nf-slider-prev');
        const nextBtn = carousel.querySelector('.nf-slider-next');

        if (!track || !prevBtn || !nextBtn) return;

        const scrollAmount = 600;

        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    });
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
        imageUrl: imgPrefix + "car-autospa-ui.jpg",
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
        imageUrl: imgPrefix + "fitcore-gym-ui.jpg",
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
    "flutter": {
        title: "FitCore - CSC584 Gym Management System",
        badge: "CSC584 ENTERPRISE PROJECT",
        year: "2024",
        rating: "UiTM Melaka Kampus Jasin",
        duration: "Full MVC Web App • JSP & Servlets",
        category: "Enterprise Java MVC & Gym Operations Management",
        imageUrl: imgPrefix + "fitcore-gym-ui.jpg",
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
        imageUrl: imgPrefix + "ai-artist-future.jpg",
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
        imageUrl: imgPrefix + "nulldirection-ui.jpg",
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

function initNetflixModal() {
    const modalBackdrop = document.getElementById('netflix-modal');
    if (!modalBackdrop) return;

    const closeBtn = modalBackdrop.querySelector('.nf-modal-close-btn');

    // Attach trigger listeners
    document.querySelectorAll('[data-netflix-project]').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            if (e.target.closest('a[href]')) return;
            e.preventDefault();
            const projectKey = trigger.getAttribute('data-netflix-project');
            openProjectModal(projectKey);
        });
    });

    // Close handlers
    closeBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
            closeModal();
        }
    });

    function openProjectModal(key) {
        const data = projectData[key];
        if (!data) return;

        const banner = modalBackdrop.querySelector('.nf-modal-banner');
        const titleEl = modalBackdrop.querySelector('.nf-modal-title');
        const matchEl = modalBackdrop.querySelector('.nf-modal-match');
        const yearEl = modalBackdrop.querySelector('.nf-modal-year');
        const ratingEl = modalBackdrop.querySelector('.nf-modal-rating');
        const durationEl = modalBackdrop.querySelector('.nf-modal-duration');
        const descEl = modalBackdrop.querySelector('.nf-modal-desc');
        const techContainer = modalBackdrop.querySelector('.nf-modal-tech-stack');
        const playBtn = modalBackdrop.querySelector('.nf-modal-play-btn');
        const githubBtn = modalBackdrop.querySelector('.nf-modal-github-btn');
        const featuresList = modalBackdrop.querySelector('.nf-modal-features-list');

        banner.style.background = `linear-gradient(180deg, rgba(20,20,20,0.2) 0%, rgba(24,24,24,0.95) 100%), url('${data.imageUrl}') center/cover no-repeat`;
        titleEl.textContent = data.title;
        if (matchEl) matchEl.style.display = 'none';
        yearEl.textContent = data.year;
        ratingEl.textContent = data.rating;
        durationEl.textContent = data.duration;
        descEl.textContent = data.description;

        // Render Tech Stack
        techContainer.innerHTML = '';
        data.technologies.forEach(tech => {
            const pill = document.createElement('span');
            pill.className = 'nf-tag-pill';
            pill.textContent = tech;
            techContainer.appendChild(pill);
        });

        // Render Features
        if (featuresList) {
            featuresList.innerHTML = '';
            data.features.forEach(feat => {
                const li = document.createElement('li');
                li.textContent = feat;
                featuresList.appendChild(li);
            });
        }

        // Action links - dynamically render based on what the project actually has
        const actionsContainer = modalBackdrop.querySelector('.nf-modal-actions');
        if (actionsContainer) {
            actionsContainer.innerHTML = '';

            if (data.pdfUrl) {
                // Photoshop artwork downloadable as PDF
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
                // Only put Live Demo if project actually has a live demo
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

                // Only put View Source if project actually has a repository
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
            }
        }

        modalBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalBackdrop.classList.remove('active');
        document.body.style.overflow = '';
    }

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
 * 5. Interactive Hanging Identification Card: Unified Lanyard Pendulum Physics & 3D Flip
 */
function initHangingIdCard() {
    const wrapper = document.getElementById('hanging-id-wrapper');
    const pendulum = document.getElementById('lanyard-pendulum');
    const assembly = document.getElementById('id-card-assembly');
    const flipper = document.getElementById('id-card-flipper');
        const shimmer = document.getElementById('id-card-shimmer');
    if (!wrapper || !pendulum || !assembly || !flipper) return;

    // Start with natural idle breeze sway
    pendulum.classList.add('nf-idle-sway');

    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let dragDistance = 0;
    let animFrameId = null;
    let currentAngle = 0;
    let anchorX = 0;
    let anchorY = 0;

    const cvBtn = document.getElementById('id-card-cv-btn');
    if (cvBtn) {
        cvBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    }

    // Pointer Down (Mouse click or touch start on card)
    function onPointerDown(e) {
        if (e.target.closest('#id-card-cv-btn') || e.target.closest('.nf-id-back-download')) return;

        isDragging = true;
        downX = e.clientX;
        downY = e.clientY;
        dragDistance = 0;

        if (animFrameId) {
            cancelAnimationFrame(animFrameId);
            animFrameId = null;
        }

        pendulum.classList.remove('nf-idle-sway');

        // Measure top ceiling anchor point
        const wrapRect = wrapper.getBoundingClientRect();
        anchorX = wrapRect.left + wrapRect.width / 2;
        anchorY = wrapRect.top;

        try {
            e.currentTarget.setPointerCapture(e.pointerId);
        } catch (err) {
            // pointer capture fallback
        }
    }

    assembly.addEventListener('pointerdown', onPointerDown);
    const strap = document.getElementById('lanyard-strap');
    if (strap) {
        strap.addEventListener('pointerdown', onPointerDown);
    }

    // Pointer Move (Mouse move or touch drag)
    assembly.addEventListener('pointermove', (e) => {
        // Specular Shimmer Follow
        if (shimmer) {
            const cardRect = assembly.getBoundingClientRect();
            const localX = e.clientX - cardRect.left;
            const localY = e.clientY - cardRect.top;
            const percX = Math.max(0, Math.min(100, (localX / cardRect.width) * 100));
            const percY = Math.max(0, Math.min(100, (localY / cardRect.height) * 100));
            shimmer.style.background = `radial-gradient(circle at ${percX}% ${percY}%, rgba(255,255,255,0.22) 0%, transparent 65%)`;
        }

        if (!isDragging) return;

        dragDistance += Math.hypot(e.movementX || 0, e.movementY || 0);

        // Calculate pendulum angle from the top ceiling anchor
        const dx = e.clientX - anchorX;
        const dy = Math.max(70, e.clientY - anchorY);
        let angle = Math.atan2(dx, dy) * (180 / Math.PI);
        angle = Math.max(-42, Math.min(42, angle));
        currentAngle = angle;

        // Rotate entire unified lanyard system smoothly
        pendulum.style.transform = `rotate(${angle}deg)`;

        // Subtle tactile flex/bend at the card hardware clip
        const cardBend = (e.clientX - downX) * 0.04;
        const cardPitch = Math.max(-10, Math.min(12, (e.clientY - downY) * 0.08));
        assembly.style.transform = `rotate(${cardBend}deg) rotateX(${cardPitch}deg)`;
    });

    // Pointer Up & Pointer Cancel (Release card to swing naturally)
    function onPointerUp(e) {
        if (!isDragging) return;
        isDragging = false;

        try {
            e.currentTarget.releasePointerCapture(e.pointerId);
        } catch (err) {
            // pointer capture may have lapsed
        }

        // 1. Release to idle sway on tap/release
        if (dragDistance < 6 && Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
            pendulum.style.transform = '';
            assembly.style.transform = '';
            pendulum.classList.add('nf-idle-sway');
            return;
        }

        // 2. Harmonic Pendulum Spring Physics on Release
        let angularVel = currentAngle * -0.04;
        let cardBend = (e.clientX - downX) * 0.04;

        function runSpringPhysics() {
            // Pendulum harmonic motion: accel = -gravity * angle - damping * velocity
            const gravity = 0.075;
            const damping = 0.955;
            const accel = -gravity * currentAngle;
            angularVel = (angularVel + accel) * damping;
            currentAngle += angularVel;
            cardBend *= 0.90;

            pendulum.style.transform = `rotate(${currentAngle}deg)`;
            if (Math.abs(cardBend) > 0.08) {
                assembly.style.transform = `rotate(${cardBend}deg)`;
            } else {
                assembly.style.transform = '';
            }

            // Stop condition: settle into gentle ambient breeze sway
            if (Math.abs(currentAngle) < 0.22 && Math.abs(angularVel) < 0.06) {
                pendulum.style.transform = '';
                assembly.style.transform = '';
                pendulum.classList.add('nf-idle-sway');
                animFrameId = null;
                return;
            }

            animFrameId = requestAnimationFrame(runSpringPhysics);
        }

        animFrameId = requestAnimationFrame(runSpringPhysics);
    }

    assembly.addEventListener('pointerup', onPointerUp);
    assembly.addEventListener('pointercancel', onPointerUp);

    // Mouse Leave (Reset shimmer highlight)
    assembly.addEventListener('mouseleave', () => {
        if (!isDragging && shimmer) {
            shimmer.style.background = '';
        }
    });
}

/**
 * 6. Interactive Hero Music Player ("Listening to: Intro by Chase Atlantic")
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

    // Chase Atlantic Playlist
    const playlist = [
        { title: "Intro", artist: "Chase Atlantic", album: "PHASES", duration: 123 }, // 2:03
        { title: "Swim", artist: "Chase Atlantic", album: "Chase Atlantic", duration: 228 }, // 3:48
        { title: "Friends", artist: "Chase Atlantic", album: "Nostalgia", duration: 223 }, // 3:43
        { title: "Slow Down", artist: "Chase Atlantic", album: "Part Three", duration: 202 }  // 3:22
    ];

    let currentTrackIdx = 0;
    let isPlaying = false;
    let currentTime = 27; // initial progress
    let timerInterval = null;
    let isMuted = false;

    // Web Audio ambient synthesis for Chase Atlantic aesthetic
    let audioCtx = null;
    let synthInterval = null;

    function startChaseAtlanticSynth() {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const notes = [
                [146.83, 220.00, 261.63], // Dm
                [116.54, 174.61, 233.08], // Bb
                [130.81, 174.61, 261.63], // F
                [130.81, 164.81, 196.00]  // C
            ];
            let chordIdx = 0;

            function playChord() {
                if (!isPlaying || !audioCtx || isMuted) return;
                const now = audioCtx.currentTime;
                const chord = notes[chordIdx % notes.length];
                chordIdx++;

                chord.forEach((freq, i) => {
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    const filter = audioCtx.createBiquadFilter();

                    osc.type = i === 0 ? 'triangle' : 'sine';
                    osc.frequency.setValueAtTime(freq, now);

                    filter.type = 'lowpass';
                    filter.frequency.setValueAtTime(750, now);

                    gain.gain.setValueAtTime(0, now);
                    gain.gain.linearRampToValueAtTime(0.04, now + 0.35);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.7);

                    osc.connect(filter);
                    filter.connect(gain);
                    gain.connect(audioCtx.destination);

                    osc.start(now);
                    osc.stop(now + 2.8);
                });
            }

            playChord();
            synthInterval = setInterval(playChord, 2800);
        } catch (e) {
            // AudioContext silent fallback
        }
    }

    function stopChaseAtlanticSynth() {
        if (synthInterval) {
            clearInterval(synthInterval);
            synthInterval = null;
        }
    }

    function formatTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    }

    function updateTrackDisplay() {
        const track = playlist[currentTrackIdx];
        titleEl.textContent = track.title;
        artistEl.textContent = track.artist;
        totalTimeEl.textContent = formatTime(track.duration);
        updateProgress();
    }

    function updateProgress() {
        const track = playlist[currentTrackIdx];
        if (currentTime > track.duration) {
            currentTime = 0;
            nextTrack();
            return;
        }
        currTimeEl.textContent = formatTime(currentTime);
        const percent = (currentTime / track.duration) * 100;
        progressFill.style.width = `${percent}%`;
    }

    // Connect native HTML5 audio events for the real song
    if (audioElement) {
        audioElement.addEventListener('loadedmetadata', () => {
            if (audioElement.duration && !isNaN(audioElement.duration)) {
                playlist[0].duration = Math.floor(audioElement.duration);
                if (currentTrackIdx === 0) {
                    totalTimeEl.textContent = formatTime(Math.floor(audioElement.duration));
                }
            }
        });

        audioElement.addEventListener('timeupdate', () => {
            if (currentTrackIdx === 0 && audioElement.duration && !isNaN(audioElement.duration)) {
                currentTime = Math.floor(audioElement.currentTime);
                currTimeEl.textContent = formatTime(currentTime);
                const percent = (audioElement.currentTime / audioElement.duration) * 100;
                progressFill.style.width = `${percent}%`;
            }
        });

        audioElement.addEventListener('ended', () => {
            isPlaying = false;
            playSvg.style.display = 'block';
            pauseSvg.style.display = 'none';
            if (soundBars) soundBars.classList.add('paused');
            progressFill.style.width = '0%';
            currTimeEl.textContent = '0:00';
            if (timerInterval) clearInterval(timerInterval);
        });
    }

    function togglePlay() {
        isPlaying = !isPlaying;
        if (isPlaying) {
            playSvg.style.display = 'none';
            pauseSvg.style.display = 'block';
            if (soundBars) soundBars.classList.remove('paused');

            // Play the real song (Intro by Chase Atlantic)
            if (audioElement) {
                const playPromise = audioElement.play();
                if (playPromise !== undefined) {
                    playPromise.catch((err) => {
                        console.warn("Audio autoplay fallback:", err);
                        startChaseAtlanticSynth();
                    });
                }
            } else {
                startChaseAtlanticSynth();
            }

            timerInterval = setInterval(() => {
                if (!audioElement || !audioElement.duration || isNaN(audioElement.duration)) {
                    currentTime++;
                    updateProgress();
                }
            }, 1000);
        } else {
            playSvg.style.display = 'block';
            pauseSvg.style.display = 'none';
            if (soundBars) soundBars.classList.add('paused');

            if (audioElement) {
                audioElement.pause();
            }
            stopChaseAtlanticSynth();
            clearInterval(timerInterval);
        }
    }

    function nextTrack() {
        currentTrackIdx = (currentTrackIdx + 1) % playlist.length;
        currentTime = 0;
        updateTrackDisplay();
        if (isPlaying) {
            stopChaseAtlanticSynth();
            startChaseAtlanticSynth();
        }
    }

    function prevTrack() {
        currentTrackIdx = (currentTrackIdx - 1 + playlist.length) % playlist.length;
        currentTime = 0;
        updateTrackDisplay();
        if (isPlaying) {
            stopChaseAtlanticSynth();
            startChaseAtlanticSynth();
        }
    }

    playBtn.addEventListener('click', togglePlay);
    if (nextBtn) nextBtn.addEventListener('click', nextTrack);
    if (prevBtn) prevBtn.addEventListener('click', prevTrack);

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
            const rect = progressBar.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const fraction = Math.max(0, Math.min(1, clickX / rect.width));
            const track = playlist[currentTrackIdx];
            currentTime = Math.floor(fraction * track.duration);
            if (audioElement && audioElement.duration) {
                audioElement.currentTime = fraction * audioElement.duration;
            }
            updateProgress();
        });
    }

    // Set initial state paused
    if (soundBars) soundBars.classList.add('paused');
    updateTrackDisplay();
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

    function render() {
        ctx.clearRect(0, 0, width, height);

        // 1. Render & Update Stars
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
    if (!hero || !planet) return;

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const moveX = ((mouseX - centerX) / centerX) * -18;
        const moveY = ((mouseY - centerY) / centerY) * -14;

        planet.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${moveX * 0.08}deg)`;
    });

    hero.addEventListener('mouseleave', () => {
        planet.style.transform = '';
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
        { id: 'hero-billboard', nav: 'home' }
    ];

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 220;
        let current = 'home';
        for (const sec of sections) {
            const el = document.getElementById(sec.id);
            if (el && scrollPos >= el.offsetTop) {
                current = sec.nav;
                break;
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
 * 10. Ambient Cursor Radial Glow (Fikri-Ilham Inspired)
 */
function initAmbientCursorGlow() {
    const cur = document.getElementById('cur') || document.querySelector('.nf-cursor-glow');
    if (!cur) return;

    if (window.matchMedia('(hover: hover)').matches) {
        window.addEventListener('pointermove', (e) => {
            cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        }, { passive: true });
    }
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
            const socialTarget = target.closest('#socials .nf-standard-card, #socials .nf-social-card, #socials a, #socials .nf-hanging-id-card');
            const workTarget = target.closest('.work-card, .work-card-wrapper, .nf-top10-item, .media-scroll');
            const linkTarget = target.closest('a, button, input, textarea, .nf-nav-item, .pill-link, [role="button"]');

            if (certTarget) {
                // Certificates: show VERIFY
                curRing.classList.add('cursor-verify');
                curRing.classList.remove('cursor-card', 'cursor-hover');
                if (curText) curText.textContent = 'VERIFY';
            } else if (socialTarget || workTarget) {
                // Social Media or Selected Work: show VIEW
                curRing.classList.add('cursor-card');
                curRing.classList.remove('cursor-verify', 'cursor-hover');
                if (curText) curText.textContent = 'VIEW';
            } else if (linkTarget) {
                // Regular interactive element
                curRing.classList.add('cursor-hover');
                curRing.classList.remove('cursor-card', 'cursor-verify');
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

