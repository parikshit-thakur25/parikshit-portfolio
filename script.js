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

    // Responsive Mobile Nav & Active Section Highlighting
    initNavbarUX();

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
                    copyToast.textContent = `Copied ${email}!`;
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
                appendTerminalLine('> Graphic Era (Deemed to be University) — B.Tech in CSE (Artificial Intelligence & Data Science) • India', 'term-response cyan');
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

/* Static Cyber Cyan-Blue Mesh Network Background on AMOLED Black */
function initLiveAmbientBackground() {
    const canvas = document.getElementById('ambientCanvas');
    if (!canvas) return;

    const grid = document.querySelector('.grid-overlay');
    if (grid) grid.style.display = 'none';

    const ctx = canvas.getContext('2d');

    function seededRandom(seed) {
        let s = seed % 2147483647;
        if (s <= 0) s += 2147483646;
        return () => {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    }

    function drawCyanMeshNetwork() {
        const width = canvas.width = window.innerWidth;
        const height = canvas.height = window.innerHeight;
        ctx.clearRect(0, 0, width, height);

        const rand = seededRandom(4207);
        const nodes = [];
        const cols = Math.max(7, Math.round(width / 150));
        const rows = Math.max(5, Math.round(height / 140));
        const cellW = width / cols;
        const cellH = height / rows;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                nodes.push({
                    x: (c + 0.15 + rand() * 0.7) * cellW,
                    y: (r + 0.15 + rand() * 0.7) * cellH,
                    radius: 1.2 + rand() * 1.4,
                    isBlue: rand() > 0.65
                });
            }
        }

        // Clean Cyber Cyan-Blue mesh connections
        const maxLinkDist = Math.min(width, height) * 0.28;
        ctx.lineCap = 'round';
        for (let i = 0; i < nodes.length; i++) {
            let links = 0;
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.hypot(dx, dy);
                if (dist < maxLinkDist && links < 4) {
                    const fade = 1 - dist / maxLinkDist;
                    const alpha = Math.min(0.32, 0.07 + fade * 0.25);
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.strokeStyle = nodes[i].isBlue
                        ? `rgba(14, 165, 233, ${alpha.toFixed(3)})`
                        : `rgba(6, 182, 212, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 0.7 + fade * 0.6;
                    ctx.stroke();
                    links++;
                }
            }
        }

        // Crisp glowing Cyber Cyan-Blue mesh nodes
        for (const n of nodes) {
            const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.radius * 4.5);
            halo.addColorStop(0, n.isBlue ? 'rgba(56, 189, 248, 0.32)' : 'rgba(34, 211, 238, 0.36)');
            halo.addColorStop(1, 'transparent');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.radius * 4.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
            ctx.fillStyle = n.isBlue ? 'rgba(56, 189, 248, 0.78)' : 'rgba(34, 211, 238, 0.85)';
            ctx.fill();
        }
    }

    drawCyanMeshNetwork();
    window.addEventListener('resize', drawCyanMeshNetwork);
}

/* Cursive Handwriting Intro Splash Screen Sequence ("Hello" + Live Quote) */
function initIntroSplash() {
    const splashOverlay = document.getElementById('introSplash');
    const splashSvg = document.getElementById('splashHelloSvg');
    const splashSubtitle = document.getElementById('splashSubtitle');
    const skipSplashBtn = document.getElementById('skipSplashBtn');

    if (!splashOverlay || !splashSvg) return;

    let hasExited = false;

    function exitSplash() {
        if (hasExited) return;
        hasExited = true;
        splashOverlay.classList.add('splash-exit-anim');
        setTimeout(() => {
            splashOverlay.style.display = 'none';
        }, 650);
    }

    // Safety timeout: dismisses automatically after Hello stroke-draw + quote finish
    setTimeout(() => {
        if (!hasExited) {
            exitSplash();
        }
    }, 8200);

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

    const selectedQuote = '"Think deeply. Build simply. Improve continuously."';

    let quoteIdx = 0;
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

    const strokes = Array.from(splashSvg.querySelectorAll('.hello-stroke'));
    strokes.forEach(path => {
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
    });

    function drawStrokeAt(idx) {
        if (hasExited) return;
        if (idx >= strokes.length) {
            setTimeout(typeQuote, 300);
            return;
        }
        const path = strokes[idx];
        const len = path.getTotalLength();
        const dur = Number(path.getAttribute('data-dur') || 420);
        const delay = Number(path.getAttribute('data-delay') || 0);

        setTimeout(() => {
            if (hasExited) return;
            const anim = path.animate(
                [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
                { duration: dur, easing: 'cubic-bezier(0.37, 0, 0.63, 1)', fill: 'forwards' }
            );
            anim.onfinish = () => {
                path.style.strokeDashoffset = '0';
                drawStrokeAt(idx + 1);
            };
        }, delay);
    }

    setTimeout(() => drawStrokeAt(0), 220);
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

    // Cache original plain text for safe live highlighting of letters, words & digits
    const highlightTargets = [];
    cards.forEach(card => {
        card.querySelectorAll('.card-title, .card-desc, .card-tag').forEach(el => {
            el.setAttribute('data-orig-text', el.textContent);
            highlightTargets.push(el);
        });
    });

    function escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function escapeRegex(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function updateHighlights(query) {
        const regex = query ? new RegExp(`(${escapeRegex(query)})`, 'gi') : null;
        highlightTargets.forEach(el => {
            const orig = el.getAttribute('data-orig-text') || '';
            if (!regex) {
                el.textContent = orig;
                return;
            }
            const parts = orig.split(regex);
            el.innerHTML = parts
                .map((part, idx) => (idx % 2 === 1
                    ? `<mark class="search-match-highlight">${escapeHtml(part)}</mark>`
                    : escapeHtml(part)))
                .join('');
        });
    }

    function applyFilters() {
        let visibleCount = 0;
        updateHighlights(searchQuery);

        cards.forEach(card => {
            const cats = (card.getAttribute('data-category') || '').split(/\s+/);
            const matchesCat = activeFilter === 'all' || cats.includes(activeFilter);
            const repoNames = Array.from(card.querySelectorAll('[data-repo]'))
                .map(el => el.getAttribute('data-repo') || '')
                .join(' ');
            const text = `${card.textContent} ${repoNames}`.toLowerCase();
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
        'Aspiring Software Engineer | Full-Stack Development.',
        'Building clean React interfaces & Python APIs.',
        'Shipping MiniGit v1.0, CodeLens Studio & CardioVision AI.'
    ];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        respEl.textContent = phrases[0];
        if (pauseBtn) pauseBtn.style.display = 'none';
        return;
    }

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
        } catch (_) { }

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
                } catch (_) { }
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

    function renderFallbackHeatmap() {
        gridEl.innerHTML = '';
        totalEl.textContent = 'Active on GitHub (@parikshit-thakur25)';
        rangeEl.textContent = 'github.com/parikshit-thakur25';

        const fragment = document.createDocumentFragment();
        const totalCells = 53 * 7;
        for (let i = 0; i < totalCells; i++) {
            const cell = document.createElement('span');
            // Subtle deterministic pattern biased toward recent weeks
            const recencyBoost = i > totalCells - 110 ? 1 : 0;
            const hash = ((i * 2654435761) >>> 0) % 17;
            let lvl = 0;
            if (hash < 2) lvl = 3 + recencyBoost;
            else if (hash < 5) lvl = 2;
            else if (hash < 8 + recencyBoost * 3) lvl = 1;
            cell.className = `gh-cell lvl-${Math.min(lvl, 4)}`;
            fragment.appendChild(cell);
        }
        gridEl.appendChild(fragment);
    }

    // Render cached contributions immediately if available (avoids stuck loading state)
    const CACHE_KEY = 'ghContribCache_v1';
    let renderedFromCache = false;
    try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
        if (cached && Array.isArray(cached.contributions) && cached.contributions.length) {
            renderCells(cached.contributions, cached.total || 0);
            renderedFromCache = true;
        }
    } catch (_) { /* ignore storage errors */ }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    fetch('https://github-contributions-api.jogruber.de/v4/parikshit-thakur25?y=last', {
        signal: controller.signal
    })
        .then(res => {
            clearTimeout(timeoutId);
            if (!res.ok) throw new Error('GitHub contributions fetch failed');
            return res.json();
        })
        .then(data => {
            const contributions = data.contributions || [];
            const total = (data.total && data.total.lastYear) || contributions.reduce((s, d) => s + (d.count || 0), 0);
            if (contributions.length) {
                renderCells(contributions, total);
                try {
                    localStorage.setItem(CACHE_KEY, JSON.stringify({ contributions, total, ts: Date.now() }));
                } catch (_) { /* ignore quota errors */ }
            } else if (!renderedFromCache) {
                renderFallbackHeatmap();
            }
        })
        .catch(() => {
            clearTimeout(timeoutId);
            if (!renderedFromCache) renderFallbackHeatmap();
        });
}

/* Warm Personal Touch: Time-of-Day Greeting */
function initWarmPersonalTouch() {
    const greetingEl = document.getElementById('warmVisitorGreeting');
    if (!greetingEl) return;

    const hr = new Date().getHours();
    const part = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
    greetingEl.textContent = `${part} — thanks for stopping by!`;
}

/* Responsive Mobile Nav Toggle & Active Section Highlighting */
function initNavbarUX() {
    const menuBtn = document.getElementById('navMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const sectionLinks = Array.from(document.querySelectorAll('.nav-links a[data-nav-section]'));

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('is-open');
            menuBtn.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a, button').forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('is-open');
                menuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    if (sectionLinks.length && 'IntersectionObserver' in window) {
        const sections = sectionLinks
            .map(link => document.getElementById(link.getAttribute('data-nav-section')))
            .filter(Boolean);

        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    sectionLinks.forEach(link => {
                        link.classList.toggle('is-active', link.getAttribute('data-nav-section') === id);
                    });
                }
            });
        }, { rootMargin: '-35% 0px -55% 0px' });

        sections.forEach(sec => navObserver.observe(sec));
    }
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
        { label: 'Open Discord (@parikshit_techiee)', hint: 'External ↗', run: () => window.open('https://discord.com/users/1558366830475747490', '_blank', 'noopener,noreferrer') },
        {
            label: 'View Resume (PDF)',
            hint: 'File',
            keywords: 'download resume cv pdf',
            run: () => window.open('resume.pdf', '_blank', 'noopener,noreferrer')
        },
        {
            label: 'View Certificate',
            hint: 'PNG',
            keywords: 'certificate certificates cft',
            run: () => window.open('cert-fullstack.png', '_blank', 'noopener,noreferrer')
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
        filtered = ACTIONS.filter(a => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q) || (a.keywords || '').toLowerCase().includes(q));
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
