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

    const spacing = 76;
    let nodes = [];

    function buildDiamondLattice() {
        nodes = [];
        const cols = Math.ceil(width / spacing) + 2;
        const rows = Math.ceil(height / (spacing * 0.72)) + 2;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const mask = (r * 7 + c * 13) % 4; // open/incomplete diamond sides
                nodes.push({
                    baseX: c * spacing + (r % 2 === 0 ? 0 : spacing * 0.5),
                    baseY: r * (spacing * 0.72),
                    x: c * spacing + (r % 2 === 0 ? 0 : spacing * 0.5),
                    y: r * (spacing * 0.72),
                    skipSide: mask,
                    phaseOffset: (r * 0.45) + (c * 0.35),
                    scale: 1
                });
            }
        }
    }

    buildDiamondLattice();

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        buildDiamondLattice();
    });

    const mouse = { x: null, y: null, radius: 245 };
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

        // Subtle Brinjal Purple cursor aura
        if (mouse.x !== null && mouse.y !== null) {
            const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 250);
            aura.addColorStop(0, 'rgba(147, 51, 234, 0.12)');
            aura.addColorStop(0.55, 'rgba(88, 28, 135, 0.05)');
            aura.addColorStop(1, 'transparent');
            ctx.fillStyle = aura;
            ctx.fillRect(0, 0, width, height);
        }

        ctx.lineCap = 'round';
        const baseRadius = 18;

        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            const wavePhase = n.baseX * 0.0065 + n.baseY * 0.005 - time * 0.0013;
            const ambientGlow = Math.pow((Math.sin(wavePhase) + 1) * 0.5, 2) * 0.42;

            let influence = 0;
            let shiftX = Math.sin(time * 0.0008 + n.phaseOffset) * 2.5;
            let shiftY = Math.cos(time * 0.0007 + n.phaseOffset) * 2.5;

            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - n.baseX;
                const dy = mouse.y - n.baseY;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius) {
                    influence = 1 - dist / mouse.radius;
                    shiftX += (dx / (dist || 1)) * influence * 9;
                    shiftY += (dy / (dist || 1)) * influence * 9;
                }
            }

            n.x += (n.baseX + shiftX - n.x) * 0.12;
            n.y += (n.baseY + shiftY - n.y) * 0.12;

            const energy = Math.max(ambientGlow, influence);
            const rSize = baseRadius + energy * 7;

            // Brinjal / Aubergine Purple palette (#581c87 -> #9333ea -> #c084fc)
            const red = Math.round(92 + (168 - 92) * energy);
            const green = Math.round(42 + (85 - 42) * energy);
            const blue = Math.round(145 + (247 - 145) * energy);
            const alpha = 0.16 + energy * 0.56;

            const top = [n.x, n.y - rSize];
            const right = [n.x + rSize * 0.85, n.y];
            const bottom = [n.x, n.y + rSize];
            const left = [n.x - rSize * 0.85, n.y];
            const sides = [
                [top, right],
                [right, bottom],
                [bottom, left],
                [left, top]
            ];

            ctx.strokeStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85 + energy * 0.85;

            // Draw incomplete / open diamond facets (skip 1 or 2 sides for networking look)
            for (let s = 0; s < 4; s++) {
                if (s === n.skipSide || (energy < 0.25 && s === (n.skipSide + 2) % 4)) continue;
                const [p1, p2] = sides[s];
                ctx.beginPath();
                ctx.moveTo(p1[0], p1[1]);
                ctx.lineTo(p2[0], p2[1]);
                ctx.stroke();
            }

            // Small diamond vertex node dot
            if (energy > 0.18) {
                ctx.beginPath();
                ctx.arc(top[0], top[1], 1.2 + energy * 1.1, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(192, 132, 252, ${(0.25 + energy * 0.55).toFixed(3)})`;
                ctx.fill();
            }

            // Live brinjal-purple network threads connecting nearby diamond nodes to cursor
            if (influence > 0.18 && mouse.x !== null && mouse.y !== null) {
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.strokeStyle = `rgba(168, 85, 247, ${(influence * 0.32).toFixed(3)})`;
                ctx.lineWidth = 0.75;
                ctx.stroke();
            }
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

    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent || navigator.platform || '');
    if (triggerBtn) {
        const kbd = triggerBtn.querySelector('kbd');
        if (kbd) kbd.textContent = isMac ? '⌘K' : 'Ctrl+K';
        triggerBtn.title = isMac ? 'Quick Command Palette (⌘K)' : 'Quick Command Palette (Ctrl+K)';
    }

    const ACTIONS = [
        { label: 'Go to Home', hint: 'Section', run: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Go to About & Skills', hint: 'Section', run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Go to Projects', hint: 'Section', run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },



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
