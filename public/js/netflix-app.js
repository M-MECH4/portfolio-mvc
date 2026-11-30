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

    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (!curDot || !curRing) return;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let isHovering = false;
    let isCard = false;
    let isVisible = false;

    window.addEventListener('pointermove', (e) => {
        if (!isVisible) {
            isVisible = true;
            document.documentElement.classList.add('custom-cursor-active');
        }
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Check whether cursor is currently above the Selected Work section
        let isBeforeWork = true;
        if (projectsSec) {
            const rect = projectsSec.getBoundingClientRect();
            if (rect.top <= 80 || e.clientY >= rect.top) {
                isBeforeWork = false;
            }
        }

        if (isBeforeWork && curAnon) {
            // Before Selected Work: Show Anonymous collaborative cursor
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
            const cardTarget = target.closest('.work-card, .work-card-wrapper, .nf-top10-item, .media-scroll');
            const linkTarget = target.closest('a, button, input, textarea, .nf-nav-item, .pill-link, [role="button"]');

            if (cardTarget && !linkTarget) {
                if (!isCard) {
                    isCard = true;
                    isHovering = false;
                    curRing.classList.add('cursor-card');
                    curRing.classList.remove('cursor-hover');
                    if (curText) curText.textContent = 'VIEW';
                }
            } else if (linkTarget) {
                if (!isHovering || isCard) {
                    isHovering = true;
                    isCard = false;
                    curRing.classList.add('cursor-hover');
                    curRing.classList.remove('cursor-card');
                    if (curText) curText.textContent = '';
                }
            } else {
                if (isHovering || isCard) {
                    isHovering = false;
                    isCard = false;
                    curRing.classList.remove('cursor-hover', 'cursor-card');
                    if (curText) curText.textContent = '';
                }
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
