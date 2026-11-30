document.addEventListener('DOMContentLoaded', () => {
    // Live Ambient Blue & Black Particle Constellation
    initLiveAmbientBackground();

    // Full-Screen Intro Splash Screen ("hello" only)
    initIntroSplash();

    // Live Matrix / Cyber Text-Shuffling for "Parikshit Thakur"
    initHeroNameShuffle();

    // Technical Skills Matrix Progress Animation
    initSkillsAnimation();

    // Typewriter Greeting
    initTypewriterGreeting();

    // 3D Parallax Tilt for Featured Top Project (CodeLens Studio)
    initHeroPreview3DCard();

    // Project Category Filter Handler
    initProjectFilters();

    // Copy Email Button
    const copyEmailBtn = document.getElementById('copyEmailBtn');

    // Cyber Terminal Elements
    const terminalInput = document.getElementById('terminalInput');
    const terminalOutput = document.getElementById('terminalOutput');

    // Copy Email to Clipboard Handler
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const email = copyEmailBtn.getAttribute('data-email');
            navigator.clipboard.writeText(email).then(() => {
                const originalText = copyEmailBtn.textContent;
                copyEmailBtn.textContent = 'Copied! ✅';
                setTimeout(() => {
                    copyEmailBtn.textContent = originalText;
                }, 2000);
            });
        });
    }

    // Interactive Cyber Terminal Logic (Developer CLI)
    if (terminalInput && terminalOutput) {
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = terminalInput.value.trim().toLowerCase();
                if (command === '') return;

                // Log user command line with emerald prompt
                appendTerminalLine(`<span class="term-prompt">parikshit@local:~$</span> ${command}`, 'term-line');
                processCommand(command);

                terminalInput.value = '';
                terminalOutput.scrollTop = terminalOutput.scrollHeight;
            }
        });
    }

    function processCommand(cmd) {
        switch (cmd) {
            case 'help':
                appendTerminalLine('> Available Commands: whoami, status, skills, projects, stats, education, contact, clear', 'term-response cyan');
                break;
            case 'whoami':
                appendTerminalLine('> Parikshit Thakur — B.Tech CSE (AI & DS) @ Graphic Era (Deemed to be University)', 'term-response cyan');
                break;
            case 'status':
                appendTerminalLine('> Status: 🟢 Building CodeLens Studio & Engineering Full-Stack ML Systems', 'term-response green');
                break;
            case 'skills':
                appendTerminalLine('> Stack: Python, JavaScript, TypeScript, C++, FastAPI, Flask, Node.js, Scikit-Learn, SQLite, MongoDB', 'term-response cyan');
                break;
            case 'projects':
                appendTerminalLine('> Projects: CodeLens Studio (AST Big-O IDE), CardioVision AI (Diagnostic ML), Raahi360 (Smart Travel & Weather Analytics Platform)', 'term-response green');
                appendTerminalLine('> Details: Check the interactive "Skills — Where I Used Them" matrix below', 'term-response');
                break;
            case 'stats':
                appendTerminalLine('> CardioVision AI Metrics: 94.2% Validation Accuracy | <100ms Inference Latency | 13 Clinical Biomarkers', 'term-response green');
                break;
            case 'education':
                appendTerminalLine('> Graphic Era (Deemed to be University) — B.Tech in CSE (Artificial Intelligence & Data Science) • Dehradun', 'term-response cyan');
                break;
            case 'contact':
                appendTerminalLine('> Email: work.parikshit07@gmail.com | Portfolio: https://www.parikshit07.tech', 'term-response cyan');
                break;
            case 'clear':
                terminalOutput.innerHTML = `
                    <p class="term-line"><span class="term-prompt">parikshit@local:~$</span> clear</p>
                    <p class="term-response green">&gt; Terminal cleared.</p>
                `;
                break;
            default:
                appendTerminalLine(`> Command not recognized: '${cmd}'. Type 'help' for available commands.`, 'term-response red');
                break;
        }
    }

    function appendTerminalLine(text, className) {
        const p = document.createElement('p');
        p.className = className;
        p.innerHTML = text;
        terminalOutput.appendChild(p);
    }
});

/* Live Interactive Brinjal Parallax Background & Particle Constellation */
function initLiveAmbientBackground() {
    const canvas = document.getElementById('ambientCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    const orb3 = document.querySelector('.orb-3');
    const grid = document.querySelector('.grid-overlay');

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 22), 55);

    const mouse = { x: null, y: null, radius: 160 };
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;

        // Calculate offset from center (-window.innerWidth/2 to +window.innerWidth/2)
        // Moving mouse right/down creates positive offset, moving left/up creates negative offset
        targetParallaxX = e.clientX - window.innerWidth / 2;
        targetParallaxY = e.clientY - window.innerHeight / 2;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
        targetParallaxX = 0;
        targetParallaxY = 0;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.7;
            this.vy = (Math.random() - 0.5) * 0.7;
            this.radius = Math.random() * 2 + 1;
            this.baseAlpha = Math.random() * 0.5 + 0.3;
        }

        update() {
            // Particle velocity with subtle drift following mouse direction
            this.x += this.vx + (currentParallaxX * 0.0012);
            this.y += this.vy + (currentParallaxY * 0.0012);

            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;

            // Interactive mouse repulsion/aura
            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    this.x -= (dx / dist) * force * 1.5;
                    this.y -= (dy / dist) * force * 1.5;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(16, 185, 129, ${this.baseAlpha * 0.75})`;
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#10b981';
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate(timestamp) {
        ctx.clearRect(0, 0, width, height);

        const time = timestamp || performance.now();

        // Smooth lerp damping to follow mouse direction fluidly
        currentParallaxX += (targetParallaxX - currentParallaxX) * 0.06;
        currentParallaxY += (targetParallaxY - currentParallaxY) * 0.06;

        // Subtle parallax movement in mouse direction with multi-layer depth
        if (orb1) {
            const o1x = currentParallaxX * 0.08 + Math.sin(time * 0.0008) * 18;
            const o1y = currentParallaxY * 0.08 + Math.cos(time * 0.001) * 15;
            orb1.style.transform = `translate3d(${o1x}px, ${o1y}px, 0)`;
        }
        if (orb2) {
            const o2x = currentParallaxX * 0.05 + Math.cos(time * 0.0007) * 16;
            const o2y = currentParallaxY * 0.05 + Math.sin(time * 0.0009) * 18;
            orb2.style.transform = `translate3d(${o2x}px, ${o2y}px, 0)`;
        }
        if (orb3) {
            const o3x = currentParallaxX * 0.11 + Math.sin(time * 0.0011) * 20;
            const o3y = currentParallaxY * 0.11 + Math.cos(time * 0.0012) * 20;
            orb3.style.transform = `translate3d(${o3x}px, ${o3y}px, 0)`;
        }
        if (grid) {
            const gx = currentParallaxX * 0.02;
            const gy = currentParallaxY * 0.02;
            grid.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
        }
        // Canvas movement in mouse direction
        const cx = currentParallaxX * 0.035;
        const cy = currentParallaxY * 0.035;
        canvas.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;

        // Ambient luminous mouse cursor spotlight aura (Terminal Emerald & Cyan)
        if (mouse.x !== null && mouse.y !== null) {
            const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 200);
            aura.addColorStop(0, 'rgba(16, 185, 129, 0.09)');
            aura.addColorStop(0.5, 'rgba(56, 189, 248, 0.03)');
            aura.addColorStop(1, 'transparent');
            ctx.fillStyle = aura;
            ctx.fillRect(0, 0, width, height);
        }

        // Draw particle constellation connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.hypot(dx, dy);

                if (dist < 120) {
                    const alpha = (1 - dist / 120) * 0.3;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}

/* Cursive Handwriting Intro Splash Screen Sequence ("hello" only) */
function initIntroSplash() {
    const splashOverlay = document.getElementById('introSplash');
    const splashText = document.getElementById('splashText');
    const skipSplashBtn = document.getElementById('skipSplashBtn');

    if (!splashOverlay || !splashText) return;

    let hasExited = false;

    function exitSplash() {
        if (hasExited) return;
        hasExited = true;
        splashOverlay.classList.add('splash-exit-anim');
        setTimeout(() => {
            splashOverlay.style.display = 'none';
        }, 750);

        // Trigger the live text shuffle for "Parikshit Thakur" as the main interface reveals!
        setTimeout(triggerHeroNameShuffle, 150);
    }

    // Safety timeout: dismisses automatically within 3.2s so it's smooth and never stalls
    setTimeout(() => {
        if (!hasExited) {
            exitSplash();
        }
    }, 3200);

    if (skipSplashBtn) {
        skipSplashBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            exitSplash();
        });
    }

    // Clicking anywhere on splash screen dismisses it immediately
    splashOverlay.addEventListener('click', exitSplash);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') {
            exitSplash();
        }
    });

    const phrase = "hello";
    let charIdx = 0;
    const typeSpeed = 100;

    function typeHello() {
        if (hasExited) return;
        if (charIdx < phrase.length) {
            splashText.textContent += phrase.charAt(charIdx);
            charIdx++;
            setTimeout(typeHello, typeSpeed);
        } else {
            // Once "hello" is fully typed, pause gracefully, then reveal main interface!
            setTimeout(exitSplash, 650);
        }
    }

    setTimeout(typeHello, 280);
}

/* Live Matrix / Cyber Text-Shuffling for "Parikshit Thakur" */
function initHeroNameShuffle() {
    const heroTitle = document.getElementById('heroNameTitle');
    if (heroTitle) {
        // Re-shuffle on mouse hover for interactive wow factor
        heroTitle.addEventListener('mouseenter', () => {
            triggerHeroNameShuffle();
        });
    }
}

function triggerHeroNameShuffle() {
    const wordElements = document.querySelectorAll('.hero-shuffle-word');
    if (!wordElements || wordElements.length === 0) return;

    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!<>-_/[]{}—=+*^?#';

    wordElements.forEach((wordEl, wordIdx) => {
        const targetText = wordEl.getAttribute('data-text') || wordEl.textContent.trim();
        let iteration = 0;
        wordEl.classList.add('is-shuffling');

        // Slightly stagger the second line ("Thakur")
        const delay = wordIdx * 140;

        setTimeout(() => {
            const interval = setInterval(() => {
                wordEl.textContent = targetText
                    .split('')
                    .map((char, index) => {
                        if (char === ' ') return ' ';
                        if (index < Math.floor(iteration)) {
                            return targetText[index];
                        }
                        return glyphs[Math.floor(Math.random() * glyphs.length)];
                    })
                    .join('');

                if (iteration >= targetText.length) {
                    wordEl.textContent = targetText;
                    wordEl.classList.remove('is-shuffling');
                    clearInterval(interval);
                }

                iteration += 1 / 2.8;
            }, 30);
        }, delay);
    });
}

/* Live Word-by-Word Typewriter Greeting */
function initTypewriterGreeting() {
    const textEl = document.getElementById('typewriterText');
    if (!textEl) return;

    const phrases = [
        "Welcome to Parikshit Thakur's Tech Lab 🚀",
        "Exploring Full-Stack Web Development & ML 🫀",
        "Building CardioVision AI & Modern Web Apps ⚡"
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function typeLoop() {
        const currentPhrase = phrases[phraseIdx];

        if (isDeleting) {
            textEl.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
        } else {
            textEl.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 40 : 70;

        if (!isDeleting && charIdx === currentPhrase.length) {
            speed = 2200;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            speed = 400;
        }

        setTimeout(typeLoop, speed);
    }

    typeLoop();
}

/* Skills Proficiency Matrix Meter Animation on Scroll */
function initSkillsAnimation() {
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    const progressFills = document.querySelectorAll('.skill-progress-fill');
    if (!progressFills || !progressFills.length) return;

    // Store target width and start from 0 for fluid scroll-trigger effect
    progressFills.forEach(fill => {
        const targetWidth = fill.style.width || '80%';
        fill.setAttribute('data-target-width', targetWidth);
        fill.style.width = '0%';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                progressFills.forEach(fill => {
                    fill.style.width = fill.getAttribute('data-target-width');
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    observer.observe(skillsSection);
}

/* 3D Parallax Tilt Card for Featured Top Project (CodeLens Studio) */
function initHeroPreview3DCard() {
    const preview = document.getElementById('hero-preview');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!preview || !finePointer || reduceMotion) return;

    const MAX = 11;
    let raf = 0;

    preview.addEventListener('pointermove', (e) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
            const r = preview.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;   // -0.5 ... 0.5
            const y = (e.clientY - r.top) / r.height - 0.5;   // -0.5 ... 0.5
            preview.style.setProperty('--rx', `${(-y * MAX).toFixed(2)}deg`);
            preview.style.setProperty('--ry', `${(x * MAX).toFixed(2)}deg`);
            preview.classList.add('is-tilting');
        });
    });

    preview.addEventListener('pointerleave', () => {
        cancelAnimationFrame(raf);
        preview.classList.remove('is-tilting');
        preview.style.removeProperty('--rx');
        preview.style.removeProperty('--ry');
    });
}

/* Interactive Project Category Filters (All, AI/ML, Web Apps, Tools) */
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.data-card');

    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            cards.forEach(card => {
                const cat = card.getAttribute('data-category');
                if (filter === 'all' || cat === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}
