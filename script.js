// Always start at the top (main hero interface) on page refresh
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
}
window.scrollTo(0, 0);
window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

document.addEventListener('DOMContentLoaded', () => {
    window.scrollTo(0, 0);
    // Live Repo Last-Worked-On (Days Only) - run immediately so it never stays '...'
    initRepoLastActive();

    // Warm Personal Touch (Live IST Clock + Greeting)
    initWarmPersonalTouch();

    // Smooth Scroll-Reveal Transitions
    initScrollReveal();

    // Cmd+K Quick Command Palette
    initCommandPalette();

    // Subtle Hero Scroll Hint
    const heroScrollHint = document.getElementById('heroScrollHint');
    if (heroScrollHint) {
        const updateScrollHint = () => {
            heroScrollHint.classList.toggle('is-hidden', window.scrollY > 40);
        };
        window.addEventListener('scroll', updateScrollHint, { passive: true });
        updateScrollHint();
    }
    // Live Ambient Blue & Black Particle Constellation
    initLiveAmbientBackground();

    // Full-Screen Intro Splash Screen ("hello" only)
    initIntroSplash();

    // Technical Skills Matrix Progress Animation
    initSkillsAnimation();

    // Live Auto-Typing & Erasing Hero Terminal Loop
    initLiveTerminalLoop();

    // 3D Parallax Tilt for Featured Top Project (CodeLens Studio)
    initHeroPreview3DCard();

    // Project Category Filter Handler
    initProjectFilters();

    // Clickable Skill -> Project Card Navigation
    initSkillProjectLinks();

    // Interactive Case Study Modals
    initCaseStudyModal();

    // Live GitHub Contribution Graph
    initGitHubContributionsGraph();

    // Copy Email Button & Toast
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyToast = document.getElementById('copyToast');

    // Cyber Terminal Elements
    const terminalInput = document.getElementById('terminalInput');
    const terminalOutput = document.getElementById('terminalOutput');

    // Copy Email to Clipboard Handler
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const email = copyEmailBtn.getAttribute('data-email');
            navigator.clipboard.writeText(email).then(() => {
                const labelSpan = copyEmailBtn.querySelector('span');
                if (labelSpan) {
                    const original = labelSpan.textContent;
                    labelSpan.textContent = 'Copied!';
                    setTimeout(() => {
                        labelSpan.textContent = original;
                    }, 2000);
                }
                if (copyToast) {
                    copyToast.classList.add('is-visible');
                    setTimeout(() => {
                        copyToast.classList.remove('is-visible');
                    }, 2400);
                }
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
                appendTerminalLine('> Available commands:', 'term-response cyan');
                appendTerminalLine('  whoami     — view my profile & tech stack', 'term-response');
                appendTerminalLine('  profile    — list my flagship projects', 'term-response');
                appendTerminalLine('  projects   — list my flagship projects', 'term-response');
                appendTerminalLine('  skills     — core languages & frameworks', 'term-response');
                appendTerminalLine('  resume     — open my resume (PDF)', 'term-response');
                appendTerminalLine('  education  — university & degree details', 'term-response');
                appendTerminalLine('  contact    — email & portfolio links', 'term-response');
                appendTerminalLine('  status     — current availability', 'term-response');
                appendTerminalLine('  clear      — reset terminal output', 'term-response');
                break;
            case 'resume':
                appendTerminalLine('> Downloading Parikshit_Thakur_Resume.pdf...', 'term-response blue');
                {
                    const dl = document.createElement('a');
                    dl.href = 'resume.pdf';
                    dl.download = 'Parikshit_Thakur_Resume.pdf';
                    document.body.appendChild(dl);
                    dl.click();
                    dl.remove();
                }
                break;
            case 'whoami':
                appendTerminalLine('> Profile: Parikshit Thakur — B.Tech CSE (AI & DS) @ Graphic Era University', 'term-response cyan');
                appendTerminalLine('> Role: Full-Stack Developer & Applied AI Builder | Stack: React, TypeScript, Python, FastAPI/Flask, SQLite/PostgreSQL', 'term-response blue');
                break;
            case 'profile':
            case 'projects':
                appendTerminalLine('> 1. MiniGit v1.0 — Pure-Python VCS (SHA-1 + zlib, trees, 3-way merge & Object X-Ray)', 'term-response blue');
                appendTerminalLine('> 2. Raahi360 — AI Travel Intelligence & Live Weather Telemetry (40+ destinations)', 'term-response cyan');
                appendTerminalLine('> 3. CodeLens Studio — Multi-Language IDE, SVG Flowcharts & Big-O AST Analyzer', 'term-response blue');
                appendTerminalLine('> 4. CardioVision AI — Clinical Heart Disease Risk Assessment (94.2% accuracy)', 'term-response cyan');
                break;
            case 'status':
                appendTerminalLine('> Status: Available for SWE / Full-Stack Internships', 'term-response green');
                break;
            case 'skills':
                appendTerminalLine('> Stack: React, TypeScript, Python, FastAPI, Flask, C++ (DSA), Scikit-Learn, SQLite, PostgreSQL', 'term-response cyan');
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

/* Live Interactive Magnetic Vector Field Background */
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

    const spacing = 44;
    let nodes = [];

    function buildVectorGrid() {
        nodes = [];
        const cols = Math.ceil(width / spacing) + 1;
        const rows = Math.ceil(height / spacing) + 1;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                nodes.push({
                    x: c * spacing + (r % 2 === 0 ? 0 : spacing * 0.25),
                    y: r * spacing,
                    angle: 0
                });
            }
        }
    }

    buildVectorGrid();

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        buildVectorGrid();
    });

    const mouse = { x: null, y: null, radius: 260 };
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        targetParallaxX = e.clientX - window.innerWidth / 2;
        targetParallaxY = e.clientY - window.innerHeight / 2;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
        targetParallaxX = 0;
        targetParallaxY = 0;
    });

    let scrollOffset = window.scrollY || 0;
    window.addEventListener('scroll', () => {
        scrollOffset = window.scrollY || 0;
    }, { passive: true });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animate(timestamp) {
        ctx.clearRect(0, 0, width, height);

        const time = timestamp || performance.now();

        currentParallaxX += (targetParallaxX - currentParallaxX) * 0.07;
        currentParallaxY += (targetParallaxY - currentParallaxY) * 0.07;
        const scrollShiftY = scrollOffset * 0.06;

        if (orb1) {
            const o1x = currentParallaxX * 0.09 + Math.sin(time * 0.0008) * 18;
            const o1y = currentParallaxY * 0.09 - scrollShiftY * 0.5 + Math.cos(time * 0.001) * 15;
            orb1.style.transform = `translate3d(${o1x}px, ${o1y}px, 0)`;
        }
        if (orb2) {
            const o2x = currentParallaxX * 0.06 + Math.cos(time * 0.0007) * 16;
            const o2y = currentParallaxY * 0.06 - scrollShiftY * 0.35 + Math.sin(time * 0.0009) * 18;
            orb2.style.transform = `translate3d(${o2x}px, ${o2y}px, 0)`;
        }
        if (orb3) {
            const o3x = currentParallaxX * 0.12 + Math.sin(time * 0.0011) * 20;
            const o3y = currentParallaxY * 0.12 - scrollShiftY * 0.7 + Math.cos(time * 0.0012) * 20;
            orb3.style.transform = `translate3d(${o3x}px, ${o3y}px, 0)`;
        }
        if (grid) {
            const gx = currentParallaxX * 0.035;
            const gy = currentParallaxY * 0.035 - (scrollOffset * 0.08) % 36;
            grid.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
        }

        // Subtle cursor radial aura
        if (mouse.x !== null && mouse.y !== null) {
            const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
            aura.addColorStop(0, 'rgba(0, 180, 255, 0.08)');
            aura.addColorStop(0.55, 'rgba(0, 110, 220, 0.03)');
            aura.addColorStop(1, 'transparent');
            ctx.fillStyle = aura;
            ctx.fillRect(0, 0, width, height);
        }

        ctx.lineCap = 'round';

        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            const wavePhase = n.x * 0.0075 + n.y * 0.0055 - time * 0.0014;
            const ambientAngle = Math.sin(wavePhase) * 0.85 + Math.cos(n.y * 0.008 - time * 0.0009) * 0.45;
            const ambientGlow = Math.pow((Math.sin(wavePhase) + 1) * 0.5, 2) * 0.38;

            let targetAngle = ambientAngle;
            let influence = 0;

            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - n.x;
                const dy = mouse.y - n.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius) {
                    influence = 1 - dist / mouse.radius;
                    targetAngle = Math.atan2(dy, dx);
                }
            }

            // Smooth shortest-angle interpolation
            let diff = targetAngle - n.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            n.angle += diff * (0.08 + influence * 0.14);

            const visualEnergy = Math.max(ambientGlow, influence);
            const len = 8.5 + visualEnergy * 8;
            const half = len * 0.5;
            const cos = Math.cos(n.angle);
            const sin = Math.sin(n.angle);

            const r = Math.round(70 + (0 - 70) * visualEnergy);
            const g = Math.round(84 + (180 - 84) * visualEnergy);
            const b = Math.round(104 + (255 - 104) * visualEnergy);
            const alpha = 0.25 + visualEnergy * 0.6;

            ctx.beginPath();
            ctx.moveTo(n.x - cos * half, n.y - sin * half);
            ctx.lineTo(n.x + cos * half, n.y + sin * half);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.15 + visualEnergy * 0.75;
            ctx.stroke();
        }

        if (!reduceMotion) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

/* Cursive Handwriting Intro Splash Screen Sequence ("Hello" + Live Quote) */
function initIntroSplash() {
    const splashOverlay = document.getElementById('introSplash');
    const splashText = document.getElementById('splashText');
    const splashSubtitle = document.getElementById('splashSubtitle');
    const skipSplashBtn = document.getElementById('skipSplashBtn');

    if (!splashOverlay || !splashText) return;

    let hasExited = false;

    function exitSplash() {
        if (hasExited) return;
        hasExited = true;
        splashOverlay.classList.add('splash-exit-anim');
        setTimeout(() => {
            splashOverlay.style.display = 'none';
        }, 1100);
    }

    // Safety timeout: dismisses automatically after Hello + quote finish
    setTimeout(() => {
        if (!hasExited) {
            exitSplash();
        }
    }, 6800);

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

    const quotes = [
        '"First, solve the problem. Then, write the code."',
        '"Simplicity is the soul of efficiency."',
        '"Make it work, make it right, make it fast."',
        '"Build software that ships, not just ideas."',
        '"Clean code always looks like it was written by someone who cares."'
    ];
    const selectedQuote = quotes[Math.floor(Math.random() * quotes.length)];

    const phrase = "Hello";
    let charIdx = 0;
    let quoteIdx = 0;
    const typeSpeed = 220;
    const quoteSpeed = 42;

    function typeQuote() {
        if (hasExited || !splashSubtitle) return;
        if (quoteIdx < selectedQuote.length) {
            splashSubtitle.textContent += selectedQuote.charAt(quoteIdx);
            quoteIdx++;
            setTimeout(typeQuote, quoteSpeed);
        } else {
            setTimeout(exitSplash, 1100);
        }
    }

    function typeHello() {
        if (hasExited) return;
        if (charIdx < phrase.length) {
            splashText.textContent += phrase.charAt(charIdx);
            charIdx++;
            setTimeout(typeHello, typeSpeed);
        } else {
            setTimeout(typeQuote, 350);
        }
    }

    setTimeout(typeHello, 360);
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
    const searchInput = document.getElementById('projectSearchInput');
    const cards = document.querySelectorAll('.data-card');
    const emptyState = document.getElementById('projectEmptyState');

    if (!cards.length) return;

    let activeFilter = 'all';
    let searchQuery = '';

    function applyFilters() {
        let visibleCount = 0;
        cards.forEach(card => {
            const cat = card.getAttribute('data-category');
            const matchesCat = activeFilter === 'all' || cat === activeFilter;
            const text = card.textContent.toLowerCase();
            const matchesSearch = !searchQuery || text.includes(searchQuery);

            if (matchesCat && matchesSearch) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        if (emptyState) {
            emptyState.hidden = visibleCount > 0;
        }
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.getAttribute('data-filter') || 'all';
            applyFilters();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            searchQuery = searchInput.value.trim().toLowerCase();
            applyFilters();
        });
    }
}

/* Live Auto-Typing & Erasing Terminal Loop with Pause Toggle */
function initLiveTerminalLoop() {
    const respEl = document.getElementById('liveTerminalResp');
    const pauseBtn = document.getElementById('termPauseBtn');
    if (!respEl) return;

    const phrases = [
        'Full-Stack Developer & Applied AI Builder.',
        'Shipping fast React interfaces & Python APIs.',
        'Building MiniGit v1.0, CodeLens Studio & CardioVision AI.'
    ];

    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let phase = 'pause';
    let isPaused = false;

    if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
            isPaused = !isPaused;
            pauseBtn.textContent = isPaused ? '[▶] play' : '[x] pause';
        });
    }

    function tick() {
        if (isPaused) {
            setTimeout(tick, 250);
            return;
        }

        const current = phrases[phraseIdx];

        if (phase === 'typing') {
            if (charIdx < current.length) {
                charIdx++;
                respEl.textContent = current.slice(0, charIdx);
                setTimeout(tick, 42);
            } else {
                phase = 'pause';
                setTimeout(tick, 1800);
            }
        } else if (phase === 'pause') {
            phase = 'erasing';
            setTimeout(tick, 40);
        } else if (phase === 'erasing') {
            if (charIdx > 0) {
                charIdx = Math.max(0, charIdx - 2);
                respEl.textContent = current.slice(0, charIdx);
                setTimeout(tick, 20);
            } else {
                phraseIdx = (phraseIdx + 1) % phrases.length;
                phase = 'typing';
                setTimeout(tick, 320);
            }
        }
    }

    setTimeout(tick, 1400);
}

/* Clickable Skill Pills -> Smooth Scroll & Highlight Target Project Card */
function initSkillProjectLinks() {
    const pills = document.querySelectorAll('.skill-pill');
    if (!pills.length) return;

    function resolveTargetId(text) {
        const lower = text.toLowerCase();
        if (lower.includes('minigit')) return 'project-minigit';
        if (lower.includes('raahi360')) return 'project-raahi360';
        if (lower.includes('codelens')) return 'project-codelens';
        if (lower.includes('cardiovision')) return 'project-cardiovision';
        return null;
    }

    function navigateToProject(targetId) {
        const card = document.getElementById(targetId);
        if (!card) return;

        // Ensure 'All' filter is active if card is currently filtered out
        const allFilterBtn = document.querySelector('.filter-btn[data-filter="all"]');
        if (allFilterBtn && card.style.display === 'none') {
            allFilterBtn.click();
        }

        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('is-highlighted');
        void card.offsetWidth;
        card.classList.add('is-highlighted');
        setTimeout(() => {
            card.classList.remove('is-highlighted');
        }, 1800);
    }

    pills.forEach(pill => {
        const targetId = resolveTargetId(pill.textContent);
        if (!targetId) return;

        pill.classList.add('is-project-link');
        pill.setAttribute('role', 'button');
        pill.setAttribute('tabindex', '0');
        pill.setAttribute('title', `Jump to ${pill.textContent.trim()} project card`);

        pill.addEventListener('click', () => navigateToProject(targetId));
        pill.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navigateToProject(targetId);
            }
        });
    });
}

/* Interactive Case Study Modal for Flagship Projects */
function initCaseStudyModal() {
    const modal = document.getElementById('caseStudyModal');
    if (!modal) return;

    const dialog = modal.querySelector('.case-study-dialog');
    const closeBtn = document.getElementById('caseStudyCloseBtn');
    const titleEl = document.getElementById('caseStudyTitle');
    const kickerEl = document.getElementById('caseStudyKicker');
    const archFlowEl = document.getElementById('csArchFlow');
    const highlightsEl = document.getElementById('csHighlights');
    const bugBoxEl = document.getElementById('csBugBox');
    const metricsGridEl = document.getElementById('csMetricsGrid');
    const demoImgEl = document.getElementById('csDemoImg');
    const demoVideoEl = document.getElementById('csDemoVideo');
    const demoStepPillEl = document.getElementById('csDemoStepPill');
    const demoStepsEl = document.getElementById('csDemoSteps');
    const demoCaptionEl = document.getElementById('csDemoCaption');
    const liveLinkEl = document.getElementById('csLiveLink');
    const repoLinkEl = document.getElementById('csRepoLink');
    const tabBtns = modal.querySelectorAll('.cs-tab');
    const overviewPanel = document.getElementById('caseStudyOverviewPanel');
    const demoPanel = document.getElementById('caseStudyDemoPanel');

    const CASE_STUDIES = {
        minigit: {
            kicker: '/CASE_STUDY · VERSION CONTROL INTERNALS',
            title: 'MiniGit v1.0',
            arch: ['Working Directory', '.minigit/index Staging', 'SHA-1 + zlib Objects', 'FastAPI & Web X-Ray'],
            highlights: [
                'Implements content-addressable blob, binary tree, and commit objects compressed with zlib under .minigit/objects.',
                'Supports staging (add/reset/rm), unified line diffs, .minigitignore filtering, branch refs, and 3-way merging with conflict markers.',
                'Paired with a FastAPI + interactive Web Object X-Ray sandbox showing how disk objects evolve in real time.'
            ],
            bug: {
                problem: 'Three-way merge occasionally overwrote untouched files or missed nested path conflicts across diverged branches.',
                cause: 'Lowest common ancestor (LCA) commit lookup walked only the first parent instead of finding the true merge base.',
                fix: 'Implemented BFS ancestor intersection across both branch histories and added deterministic 3-way diff conflict markers.'
            },
            metrics: [
                { val: 'SHA-1 + zlib', lbl: 'Object Store' },
                { val: '3-Way Merge', lbl: 'Conflict Resolution' },
                { val: 'Object X-Ray', lbl: 'Live Web Sandbox' }
            ],
            img: 'minigit-ui.png',
            video: null,
            demoSteps: [
                { label: '1. Staging & Hashing', caption: 'Stages working directory files into .minigit/index and stores SHA-1 + zlib compressed blobs.', img: 'minigit-ui.png', scale: '1', origin: '50% 50%' },
                { label: '2. Object Lattice', caption: 'Visualizes working tree, staged index, and main/feature branch pointers live in the browser.', img: 'minigit-ui.png', scale: '1.26', origin: '76% 52%' },
                { label: '3. Commit & Merge', caption: 'Runs minigit commit, diff, branch, and 3-way merge commands directly from the live sandbox.', img: 'minigit-ui.png', scale: '1.24', origin: '30% 68%' }
            ],
            caption: 'MiniGit v1.0 pure-Python VCS paired with an interactive browser Object X-Ray & CLI sandbox.',
            liveUrl: 'https://minigit.parikshit07.tech',
            repoUrl: 'https://github.com/parikshit-thakur25/Mini_git'
        },
        raahi360: {
            kicker: '/CASE_STUDY · AI TRAVEL INTELLIGENCE',
            title: 'Raahi360',
            arch: ['React 18 + TypeScript UI', 'FastAPI Async Router', 'Open-Meteo Telemetry API', 'Fog & Suitability Scorer'],
            highlights: [
                'Aggregates live weather, visibility, and elevation data across 40+ Indian destinations in 16 states.',
                'Computes multi-profile travel suitability scores (solo, family, adventure) with dynamic fog-risk modeling.',
                'In-memory TTL caching reduces redundant Open-Meteo API calls and keeps destination searches snappy.'
            ],
            bug: {
                problem: 'Rapid origin/destination filter changes fired overlapping weather requests, causing stale scores to overwrite newer results.',
                cause: 'Async responses resolved out of order without request cancellation.',
                fix: 'Added AbortController cancellation on superseded frontend fetches and normalized backend telemetry schemas.'
            },
            metrics: [
                { val: '40+', lbl: 'Destinations Covered' },
                { val: '16 States', lbl: 'Live Telemetry Grid' },
                { val: '<300ms', lbl: 'Cached API Response' }
            ],
            img: 'raahi360-ui.png',
            video: null,
            demoSteps: [
                { label: '1. GPS & Origin', caption: 'Selects starting city or live GPS coordinates and calculates road distances across 40+ Indian destinations.', img: 'raahi360-ui.png', scale: '1', origin: '50% 50%' },
                { label: '2. Live Telemetry', caption: 'Fetches Open-Meteo temperature, visibility, and elevation feeds to model real-time fog risk.', img: 'raahi360-ui.png', scale: '1.24', origin: '50% 35%' },
                { label: '3. Raahi Score', caption: 'Computes 0-100 suitability scores tailored for solo, family, and adventure travel profiles.', img: 'raahi360-ui.png', scale: '1.26', origin: '50% 82%' }
            ],
            caption: 'Raahi360 live travel intelligence dashboard with suitability scoring and interactive Leaflet map. (Render free-tier backend may take ~30s on cold start.)',
            liveUrl: 'https://raahi360.parikshit07.tech',
            repoUrl: 'https://github.com/parikshit-thakur25/raahi360'
        },
        codelens: {
            kicker: '/CASE_STUDY · MULTI-LANGUAGE COMPILER IDE',
            title: 'CodeLens Studio',
            arch: ['React 19 Editor UI', 'FastAPI Execution API', 'Python AST / Tree-Sitter', '3-Tier Sandbox Runner'],
            highlights: [
                'Parses Python, C, C++, and Java source into AST nodes to generate live interactive SVG execution flowcharts.',
                'Estimates static Big-O time & space complexity by inspecting loop nesting and recursion depth.',
                '3-tier execution fallback (local subprocess, Judge0 CE, Wandbox) keeps code execution resilient.'
            ],
            bug: {
                problem: 'Nested loops with early break/return statements miscalculated worst-case Big-O complexity and broke SVG edge routing.',
                cause: 'AST visitor only counted loop depth without tracking control-flow exits.',
                fix: 'Refactored control-flow graph traversal to track branch termination nodes and clamp SVG node coordinates.'
            },
            metrics: [
                { val: '4 Langs', lbl: 'Python · C · C++ · Java' },
                { val: '<100ms', lbl: 'AST & Flowchart Parse' },
                { val: '3-Tier', lbl: 'Sandboxed Execution' }
            ],
            img: 'codelens-ui.png',
            video: null,
            demoSteps: [
                { label: '1. Multi-Lang Editor', caption: 'Write Python, C, C++, or Java directly in the browser with zero local setup.', img: 'codelens-ui.png', scale: '1', origin: '50% 50%' },
                { label: '2. AST Flowchart', caption: 'Parses source code via Python AST / Tree-Sitter into an interactive SVG execution flowchart.', img: 'codelens-ui.png', scale: '1.28', origin: '82% 45%' },
                { label: '3. Big-O & Sandbox', caption: 'Reports static time/space Big-O complexity in <100ms and executes safely in a 3-tier sandbox.', img: 'codelens-ui.png', scale: '1.24', origin: '25% 65%' }
            ],
            caption: 'CodeLens Studio splitting live code execution with automated SVG flowchart generation and Big-O diagnostics.',
            liveUrl: 'https://codelens.parikshit07.tech',
            repoUrl: 'https://github.com/parikshit-thakur25/CodeLens'
        },
        cardiovision: {
            kicker: '/CASE_STUDY · CLINICAL ML DIAGNOSTICS',
            title: 'CardioVision AI',
            arch: ['HTML/CSS Clinical Form', 'Flask Inference Server', 'StandardScaler Pipeline', 'Scikit-Learn Classifier'],
            highlights: [
                'Evaluates 13 clinical biomarkers (age, cholesterol, resting ECG, ST depression, etc.) in real time.',
                'Applies the exact training-time StandardScaler transformation before model inference to prevent feature drift.',
                'Returns instant risk probability with clear clinical threshold indicators.'
            ],
            bug: {
                problem: 'Live predictions differed from notebook validation accuracy when deployed on Render.',
                cause: 'Raw user inputs were passed directly to the classifier without fitting/loading the persisted scaler.',
                fix: 'Serialized both the scaler and trained model together in the inference pipeline and validated input ranges.'
            },
            metrics: [
                { val: '94.2%', lbl: 'Validation Accuracy' },
                { val: '13', lbl: 'Clinical Biomarkers' },
                { val: '<100ms', lbl: 'Model Inference' }
            ],
            img: 'cardiovision-ui.png',
            video: null,
            demoSteps: [
                { label: '1. 13 Biomarkers', caption: 'Captures clinical inputs including age, cholesterol, resting ECG, and ST depression.', img: 'cardiovision-ui.png', scale: '1', origin: '50% 50%' },
                { label: '2. Scaler Pipeline', caption: 'Applies the persisted training-time StandardScaler so live inputs match model expectations.', img: 'cardiovision-ui.png', scale: '1.25', origin: '25% 48%' },
                { label: '3. Risk Output', caption: 'Returns instant cardiovascular risk classification with 94.2% validation accuracy.', img: 'cardiovision-ui.png', scale: '1.28', origin: '78% 48%' }
            ],
            caption: 'CardioVision AI biomarker input and risk assessment interface. (Hosted on Render free tier — ~30s cold start if asleep.)',
            liveUrl: 'https://heart-disease-prediction-f37g.onrender.com',
            repoUrl: 'https://github.com/parikshit-thakur25/heart-disease-prediction'
        }
    };

    let lastFocusedEl = null;

    function setActiveTab(tabName) {
        tabBtns.forEach(btn => {
            const isActive = btn.getAttribute('data-cs-tab') === tabName;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', String(isActive));
        });
        overviewPanel.hidden = tabName !== 'overview';
        demoPanel.hidden = tabName !== 'demo';
    }

    function openModal(key) {
        const data = CASE_STUDIES[key];
        if (!data) return;

        lastFocusedEl = document.activeElement;
        kickerEl.textContent = data.kicker;
        titleEl.textContent = data.title;

        archFlowEl.innerHTML = data.arch
            .map((node, i) => `<span class="cs-arch-node">${node}</span>${i < data.arch.length - 1 ? '<span class="cs-arch-arrow">→</span>' : ''}`)
            .join('');

        highlightsEl.innerHTML = data.highlights.map(item => `<li>${item}</li>`).join('');

        bugBoxEl.innerHTML = `
            <div><strong>Problem:</strong> ${data.bug.problem}</div>
            <div><strong>Root Cause:</strong> ${data.bug.cause}</div>
            <div><strong>Fix:</strong> ${data.bug.fix}</div>
        `;

        metricsGridEl.innerHTML = data.metrics
            .map(m => `<div class="cs-metric-badge"><span class="cs-metric-val">${m.val}</span><span class="cs-metric-lbl">${m.lbl}</span></div>`)
            .join('');

        if (data.video && demoVideoEl) {
            demoVideoEl.src = data.video;
            demoVideoEl.hidden = false;
            demoImgEl.hidden = true;
        } else {
            if (demoVideoEl) {
                demoVideoEl.hidden = true;
                demoVideoEl.removeAttribute('src');
            }
            demoImgEl.hidden = false;
            demoImgEl.src = data.img;
            demoImgEl.alt = `${data.title} Demo Preview`;
        }

        if (demoStepsEl && data.demoSteps) {
            demoStepsEl.innerHTML = data.demoSteps
                .map((st, idx) => `<button type="button" class="cs-demo-step-btn${idx === 0 ? ' active' : ''}" data-step-idx="${idx}">${st.label}</button>`)
                .join('');
            const selectStep = (idx) => {
                const st = data.demoSteps[idx];
                if (!st) return;
                demoStepsEl.querySelectorAll('.cs-demo-step-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
                if (demoStepPillEl) demoStepPillEl.textContent = `Step ${idx + 1}/${data.demoSteps.length}`;
                demoCaptionEl.textContent = st.caption;
                if (demoImgEl && !demoImgEl.hidden) {
                    if (st.img && demoImgEl.getAttribute('src') !== st.img) {
                        demoImgEl.src = st.img;
                    }
                    demoImgEl.style.transformOrigin = st.origin || '50% 50%';
                    demoImgEl.style.transform = `scale(${st.scale || '1'})`;
                }
            };
            demoStepsEl.querySelectorAll('.cs-demo-step-btn').forEach(btn => {
                btn.addEventListener('click', () => selectStep(Number(btn.getAttribute('data-step-idx'))));
            });
            selectStep(0);
        } else {
            demoCaptionEl.textContent = data.caption;
        }
        liveLinkEl.href = data.liveUrl;
        repoLinkEl.href = data.repoUrl;

        setActiveTab('overview');
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (dialog) dialog.focus();
    }

    function closeModal() {
        if (modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = '';
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
        }
    }

    document.querySelectorAll('[data-case-study]').forEach(btn => {
        btn.addEventListener('click', () => {
            openModal(btn.getAttribute('data-case-study'));
        });
    });

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setActiveTab(btn.getAttribute('data-cs-tab'));
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.querySelectorAll('[data-close-modal]').forEach(el => {
        el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
}

/* Live GitHub Repo Last-Worked-On Badge (Days Only) */
function initRepoLastActive() {
    const badges = document.querySelectorAll('.repo-last-active[data-repo]');
    if (!badges.length) return;

    function formatDaysAgo(isoDate) {
        const pushedDate = new Date(isoDate);
        if (Number.isNaN(pushedDate.getTime())) return null;
        const todayMidnight = new Date();
        todayMidnight.setHours(0, 0, 0, 0);
        const pushedMidnight = new Date(pushedDate);
        pushedMidnight.setHours(0, 0, 0, 0);
        const days = Math.max(0, Math.round((todayMidnight.getTime() - pushedMidnight.getTime()) / 86400000));
        if (days === 0) return 'Today';
        if (days === 1) return '1 day ago';
        return `${days} days ago`;
    }

    badges.forEach(badge => {
        const repo = badge.getAttribute('data-repo');
        const fallbackDate = badge.getAttribute('data-fallback-date');
        if (!repo) return;

        // Render fallback immediately so '...' is never stuck
        if (fallbackDate) {
            const initialLabel = formatDaysAgo(fallbackDate);
            if (initialLabel) badge.textContent = initialLabel;
        }

        const cacheKey = `gh_pushed_${repo}`;
        try {
            const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
            if (cached && cached.pushed_at) {
                const label = formatDaysAgo(cached.pushed_at);
                if (label) badge.textContent = label;
                if ((Date.now() - cached.fetchedAt) < 60000) {
                    return;
                }
            }
        } catch (_) {}

        fetch(`https://api.github.com/repos/${repo}`, {
            headers: { 'Accept': 'application/vnd.github+json' }
        })
            .then(res => {
                if (!res.ok) throw new Error('GitHub repo fetch failed');
                return res.json();
            })
            .then(data => {
                if (!data || !data.pushed_at) throw new Error('Missing pushed_at');
                try {
                    localStorage.setItem(cacheKey, JSON.stringify({ pushed_at: data.pushed_at, fetchedAt: Date.now() }));
                } catch (_) {}
                const label = formatDaysAgo(data.pushed_at);
                if (label) badge.textContent = label;
            })
            .catch(() => {
                const fallbackLabel = fallbackDate ? formatDaysAgo(fallbackDate) : null;
                badge.textContent = fallbackLabel || 'Active';
            });
    });
}

/* Live GitHub Contribution Graph for @parikshit-thakur25 */
function initGitHubContributionsGraph() {
    const gridEl = document.getElementById('ghContribGrid');
    const totalEl = document.getElementById('ghContribTotal');
    const rangeEl = document.getElementById('ghContribRange');
    if (!gridEl || !totalEl || !rangeEl) return;

    function renderCells(contributions, total) {
        gridEl.innerHTML = '';
        if (!contributions || !contributions.length) return;

        const firstDate = contributions[0].date;
        const lastDate = contributions[contributions.length - 1].date;
        totalEl.textContent = `${total.toLocaleString()} contributions in the past year.`;
        rangeEl.textContent = `${firstDate} to ${lastDate}`;

        const fragment = document.createDocumentFragment();
        contributions.forEach(day => {
            const cell = document.createElement('span');
            const count = day.count || 0;
            let countLvl = 0;
            if (count >= 10) countLvl = 4;
            else if (count >= 6) countLvl = 3;
            else if (count >= 3) countLvl = 2;
            else if (count >= 1) countLvl = 1;
            const lvl = Math.min(Math.max(day.level || 0, countLvl), 4);
            cell.className = `gh-cell lvl-${lvl}`;
            cell.title = `${count} contribution${count === 1 ? '' : 's'} on ${day.date}`;
            fragment.appendChild(cell);
        });
        gridEl.appendChild(fragment);
    }

    fetch('https://github-contributions-api.jogruber.de/v4/parikshit-thakur25?y=last')
        .then(res => {
            if (!res.ok) throw new Error('GitHub contributions fetch failed');
            return res.json();
        })
        .then(data => {
            const contributions = data.contributions || [];
            const total = (data.total && data.total.lastYear) || contributions.reduce((s, d) => s + (d.count || 0), 0);
            renderCells(contributions, total);
        })
        .catch(() => {
            totalEl.textContent = 'View live contributions on GitHub (@parikshit-thakur25)';
            rangeEl.textContent = 'github.com/parikshit-thakur25';
        });
}

/* Warm Personal Touch: Live Dehradun IST Clock (HH:MM:SS) & Time-of-Day Greeting */
function initWarmPersonalTouch() {
    const heroClockEl = document.getElementById('heroDigitalClock');
    const greetingEl = document.getElementById('warmVisitorGreeting');

    function updateTime() {
        const now = new Date();
        if (heroClockEl) {
            try {
                const fullIst = new Intl.DateTimeFormat('en-IN', {
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: true
                }).format(now);
                heroClockEl.textContent = `${fullIst} IST`;
            } catch (_) {
                heroClockEl.textContent = now.toLocaleTimeString();
            }
        }
        if (greetingEl) {
            const hr = now.getHours();
            const part = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
            greetingEl.textContent = `${part} — thanks for stopping by!`;
        }
    }

    updateTime();
    setInterval(updateTime, 1000);
}

/* Smooth Scroll-Reveal Transitions for Sections */
function initScrollReveal() {
    const sections = document.querySelectorAll('.cyber-section');
    if (!sections.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    sections.forEach(sec => sec.classList.add('reveal-pending'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    sections.forEach(sec => observer.observe(sec));
}

/* Quick Command Palette (Cmd+K / Ctrl+K) */
function initCommandPalette() {
    const modal = document.getElementById('cmdKModal');
    const triggerBtn = document.getElementById('cmdKBtn');
    const input = document.getElementById('cmdKInput');
    const listEl = document.getElementById('cmdKList');
    if (!modal || !input || !listEl) return;

    const ACTIONS = [
        { label: 'Go to Home', hint: 'Section', run: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Go to About & Skills', hint: 'Section', run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Go to Projects', hint: 'Section', run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Open Case Study: MiniGit v1.0', hint: 'Architecture', run: () => document.querySelector('[data-case-study="minigit"]')?.click() },
        { label: 'Open Case Study: Raahi360', hint: 'Architecture', run: () => document.querySelector('[data-case-study="raahi360"]')?.click() },
        { label: 'Open Case Study: CodeLens Studio', hint: 'Architecture', run: () => document.querySelector('[data-case-study="codelens"]')?.click() },
        { label: 'Open Case Study: CardioVision AI', hint: 'Architecture', run: () => document.querySelector('[data-case-study="cardiovision"]')?.click() },
        { label: 'Copy Email (work.parikshit07@gmail.com)', hint: 'Clipboard', run: () => document.getElementById('copyEmailBtn')?.click() },
        {
            label: 'Download Resume (PDF)',
            hint: 'File',
            run: () => {
                const a = document.createElement('a');
                a.href = 'resume.pdf';
                a.download = 'Parikshit_Thakur_Resume.pdf';
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
        },
        { label: 'Open GitHub (@parikshit-thakur25)', hint: 'External ↗', run: () => window.open('https://github.com/parikshit-thakur25', '_blank', 'noopener,noreferrer') },
        { label: 'Open LinkedIn', hint: 'External ↗', run: () => window.open('https://www.linkedin.com/in/parikshit-thakur-1a098a2a3', '_blank', 'noopener,noreferrer') }
    ];

    let filtered = ACTIONS.slice();
    let activeIdx = 0;

    function renderList() {
        if (!filtered.length) {
            listEl.innerHTML = '<li class="cmdk-item"><span>No matching commands</span></li>';
            return;
        }
        listEl.innerHTML = filtered
            .map((act, i) => `<li class="cmdk-item${i === activeIdx ? ' is-active' : ''}" data-cmd-idx="${i}" role="option" aria-selected="${i === activeIdx}"><span>${act.label}</span><span class="cmdk-item-hint">${act.hint}</span></li>`)
            .join('');

        listEl.querySelectorAll('.cmdk-item[data-cmd-idx]').forEach(el => {
            el.addEventListener('click', () => {
                const idx = Number(el.getAttribute('data-cmd-idx'));
                executeAction(idx);
            });
        });
    }

    function executeAction(idx) {
        const act = filtered[idx];
        closePalette();
        if (act && typeof act.run === 'function') act.run();
    }

    function openPalette() {
        input.value = '';
        filtered = ACTIONS.slice();
        activeIdx = 0;
        renderList();
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        setTimeout(() => input.focus(), 10);
    }

    function closePalette() {
        if (modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = '';
    }

    if (triggerBtn) triggerBtn.addEventListener('click', openPalette);
    modal.querySelectorAll('[data-close-cmdk]').forEach(el => el.addEventListener('click', closePalette));

    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        filtered = ACTIONS.filter(a => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q));
        activeIdx = 0;
        renderList();
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (filtered.length) {
                activeIdx = (activeIdx + 1) % filtered.length;
                renderList();
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (filtered.length) {
                activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
                renderList();
            }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (filtered.length) executeAction(activeIdx);
        }
    });

    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (modal.hidden) openPalette();
            else closePalette();
        } else if (e.key === 'Escape' && !modal.hidden) {
            closePalette();
        }
    });
}
