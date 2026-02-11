// Main Application Logic for AlgoViz Pro - Enhanced with Target Value for All Algorithms

document.addEventListener('DOMContentLoaded', () => {
    // INNOVATIVE START: Particle Background & Login Transition
    initParticles();
    handleLogin();

    // Initialize visualizer
    const viz = new Visualizer('vizArea');
    let currentAlgo = 'binary';

    // Get input elements
    const arraySizeInput = document.getElementById('arraySizeInput');
    const arrayInput = document.getElementById('arrayInput');
    const searchTarget = document.getElementById('searchTarget');
    const targetSuggestions = document.getElementById('targetSuggestions');
    const generateBtn = document.getElementById('generateBtn');
    const dpInputRow = document.getElementById('dpInputRow');
    const graphInputRow = document.getElementById('graphInputRow');
    const lcsGroup = document.getElementById('lcsGroup');
    const lcsGroup2 = document.getElementById('lcsGroup2');
    const knapsackGroup = document.getElementById('knapsackGroup');

    // Generate array based on size
    function generateArrayBySize() {
        const size = parseInt(arraySizeInput.value) || 15;
        const clampedSize = Math.max(5, Math.min(50, size));

        // Generate random array
        const arr = Array.from({ length: clampedSize }, () =>
            Math.floor(Math.random() * 90) + 10
        );

        // Update input field
        arrayInput.value = arr.join(', ');

        // Apply to visualizer
        viz.array = arr;
        viz.renderBars();
        viz.resetStats();

        // Show target suggestions
        showTargetSuggestions(arr);

        return arr;
    }

    // Show target suggestions from array
    function showTargetSuggestions(arr) {
        if (!targetSuggestions) return;

        // Get 5 random values from array as suggestions
        const shuffled = [...arr].sort(() => Math.random() - 0.5);
        const suggestions = shuffled.slice(0, 5);

        targetSuggestions.innerHTML = suggestions.map(val =>
            `<button class="suggestion-btn" onclick="setTarget(${val})">${val}</button>`
        ).join('');

        // Set first suggestion as default target
        if (!searchTarget.value) {
            searchTarget.value = suggestions[0];
        }
    }

    // Set target value
    window.setTarget = function (val) {
        searchTarget.value = val;
        searchTarget.classList.add('pulse');
        setTimeout(() => searchTarget.classList.remove('pulse'), 300);
    };

    // Parse array from custom input
    function getArrayFromInput() {
        const text = arrayInput.value.trim();
        if (!text) return null;

        const arr = text.split(',')
            .map(s => parseInt(s.trim()))
            .filter(n => !isNaN(n) && n > 0 && n < 500);

        return arr.length > 0 ? arr : null;
    }

    // Apply custom array
    function applyCustomArray() {
        const arr = getArrayFromInput();
        if (arr && arr.length > 0) {
            viz.array = arr;
            viz.renderBars();
            viz.resetStats();
            showTargetSuggestions(arr);
            return true;
        }
        return false;
    }

    // Get search target
    function getSearchTarget() {
        return parseInt(searchTarget.value) || 0;
    }

    // Show/hide input groups based on algorithm
    function updateInputVisibility(algo) {
        const isSearching = ['binary', 'linear'].includes(algo);
        const isSorting = ['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap'].includes(algo);
        const isGraph = ['bfs', 'dfs', 'dijkstra', 'bellman', 'kruskal', 'prim'].includes(algo);
        const isFibonacci = algo === 'fibonacci';
        const isLCS = algo === 'lcs';
        const isKnapsack = algo === 'knapsack';
        const isDP = isFibonacci || isLCS || isKnapsack;

        // Show/hide main input rows
        const firstRow = document.querySelector('.input-row:first-child');
        const targetRow = document.querySelector('.target-row');

        // Array inputs for sorting/searching
        if (firstRow) firstRow.style.display = (isSearching || isSorting) ? 'flex' : 'none';
        if (targetRow) targetRow.style.display = (isSearching || isSorting) ? 'flex' : 'none';

        // DP inputs
        if (dpInputRow) dpInputRow.style.display = isDP ? 'flex' : 'none';
        if (lcsGroup) lcsGroup.style.display = isLCS ? 'flex' : 'none';
        if (lcsGroup2) lcsGroup2.style.display = isLCS ? 'flex' : 'none';
        if (knapsackGroup) knapsackGroup.style.display = isKnapsack ? 'flex' : 'none';

        // Graph inputs
        if (graphInputRow) graphInputRow.style.display = isGraph ? 'flex' : 'none';

        // Render appropriate visualization
        if (isGraph || isDP) {
            viz.renderGraphOrDP(algo);
        } else if (viz.array.length === 0) {
            generateArrayBySize();
        } else {
            viz.renderBars();
        }
    }

    // Initialize with default array
    generateArrayBySize();
    updateInputVisibility('binary');

    // Generate button click
    generateBtn.addEventListener('click', () => {
        // Check if custom array is entered
        if (arrayInput.value.trim()) {
            if (applyCustomArray()) {
                return;
            }
        }
        // Otherwise generate by size
        generateArrayBySize();
    });

    // Enter key in array input
    arrayInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            applyCustomArray();
        }
    });

    // Smooth scroll helper
    window.scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    // Category tabs
    const tabBtns = document.querySelectorAll('.tab-btn');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderAlgorithmCards(btn.dataset.category);
        });
    });

    // Render algorithm cards
    function renderAlgorithmCards(category) {
        const grid = document.getElementById('algorithmsGrid');
        const algos = getAlgorithmsByCategory(category);

        grid.innerHTML = algos.map(algo => `
            <div class="algo-card" data-algo="${algo.key}">
                <div class="algo-card-header">
                    <div class="algo-icon">${algo.icon}</div>
                    <div class="algo-info">
                        <h3>${algo.name}</h3>
                        <span class="algo-category">${getCategoryName(algo.category)}</span>
                    </div>
                </div>
                <p class="algo-description">${algo.description}</p>
                <div class="algo-complexity">
                    <span class="complexity-tag time">⏱️ ${algo.timeComplexity}</span>
                    <span class="complexity-tag space">💾 ${algo.spaceComplexity}</span>
                </div>
                <div class="algo-card-action">→</div>
            </div>
        `).join('');

        grid.querySelectorAll('.algo-card').forEach(card => {
            card.addEventListener('click', () => openModal(card.dataset.algo));
        });
    }

    function getCategoryName(cat) {
        const names = {
            searching: 'Searching Algorithm',
            sorting: 'Sorting Algorithm',
            graph: 'Graph Algorithm',
            dp: 'Dynamic Programming'
        };
        return names[cat] || cat;
    }

    // Initial render
    renderAlgorithmCards('searching');

    // Visualizer controls
    const algoSelect = document.getElementById('algoSelect');
    const speedSlider = document.getElementById('speedSlider');
    const speedValue = document.getElementById('speedValue');
    const speedMs = document.getElementById('speedMs');
    const speedPresets = document.querySelectorAll('.speed-preset');
    const runBtn = document.getElementById('runBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stepBtn = document.getElementById('stepBtn');
    const resetBtn = document.getElementById('resetBtn');

    // Calculate delay from speed
    function getDelayFromSpeed(speed) {
        return Math.max(30, 500 - (speed * 45));
    }

    // Update speed display
    function updateSpeedDisplay(speed) {
        const delay = getDelayFromSpeed(speed);
        speedValue.textContent = speed + 'x';
        if (speedMs) speedMs.textContent = `~${delay}ms delay`;

        // Update active preset
        speedPresets.forEach(btn => {
            btn.classList.toggle('active', parseInt(btn.dataset.speed) === speed);
        });
    }

    algoSelect.addEventListener('change', (e) => {
        currentAlgo = e.target.value;
        viz.stop();

        const isGrid = ['astar', 'dijkstra_grid', 'bfs_grid'].includes(currentAlgo);
        document.getElementById('gridContainer').style.display = isGrid ? 'grid' : 'none';
        document.querySelector('.bars-container')?.style.setProperty('display', isGrid ? 'none' : 'flex');

        if (isGrid) {
            viz.initGrid();
        }

        updateInputVisibility(currentAlgo);
    });

    // Audio Toggle Listener
    const audioToggle = document.getElementById('audioToggle');
    const audioStatus = document.getElementById('audioStatus');
    if (audioToggle) {
        audioToggle.addEventListener('click', () => {
            const isEnabled = viz.initAudio();
            audioStatus.textContent = isEnabled ? '🔊 Sound ON' : '🔇 Sound OFF';
            audioToggle.classList.toggle('active', isEnabled);
        });
    }

    speedSlider.addEventListener('input', (e) => {
        const speed = parseInt(e.target.value);
        viz.setSpeed(speed);
        updateSpeedDisplay(speed);
    });

    // Speed preset buttons
    speedPresets.forEach(btn => {
        btn.addEventListener('click', () => {
            const speed = parseInt(btn.dataset.speed);
            speedSlider.value = speed;
            viz.setSpeed(speed);
            updateSpeedDisplay(speed);
        });
    });

    // Initialize speed display
    updateSpeedDisplay(5);

    runBtn.addEventListener('click', async () => {
        if (viz.isRunning) {
            viz.stop();
            runBtn.querySelector('.btn-text').textContent = 'Run Algorithm';
        } else {
            runBtn.querySelector('.btn-text').textContent = 'Stop';

            const target = getSearchTarget();

            // Run with target for searching algorithms
            if (currentAlgo === 'binary' || currentAlgo === 'linear') {
                if (!target) {
                    alert('⚠️ Please set a Target Value to search for!');
                    return;
                }
                await viz.runSearch(currentAlgo, target);
            } else if (['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap'].includes(currentAlgo)) {
                // Sorting with target highlight
                await viz.runWithTarget(currentAlgo, target);
            } else {
                await viz.run(currentAlgo);
            }

            runBtn.querySelector('.btn-text').textContent = 'Run Algorithm';
        }
    });

    pauseBtn?.addEventListener('click', () => {
        if (viz.isRunning) {
            viz.pause();
            pauseBtn.querySelector('.btn-text').textContent = viz.isPaused ? 'Resume' : 'Pause';
        }
    });

    stepBtn?.addEventListener('click', () => {
        viz.step();
    });

    resetBtn.addEventListener('click', () => {
        viz.stop();
        generateArrayBySize();
        runBtn.querySelector('.btn-text').textContent = 'Run Algorithm';
    });

    // Modal functionality
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalTabs = document.querySelectorAll('.modal-tab');
    let modalViz = null;
    let currentModalAlgo = null;

    function openModal(algoKey) {
        const algo = algorithms[algoKey];
        if (!algo) return;

        currentModalAlgo = algoKey;

        document.getElementById('modalIcon').textContent = algo.icon;
        document.getElementById('modalTitle').textContent = algo.name;
        document.getElementById('modalComplexity').innerHTML = `
            <span class="complexity-badge time">Time: ${algo.timeComplexity}</span>
            <span class="complexity-badge space">Space: ${algo.spaceComplexity}</span>
        `;
        document.getElementById('explanationContent').innerHTML = algo.explanation;
        document.getElementById('codeContent').textContent = algo.code;

        modalTabs.forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.modal-tab-content').forEach(c => c.classList.remove('active'));
        modalTabs[0].classList.add('active');
        document.getElementById('explanationTab').classList.add('active');

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';

        setTimeout(() => {
            const modalVizArea = document.getElementById('modalVizArea');
            if (modalVizArea) {
                modalViz = new Visualizer('modalVizArea');
                if (['bfs', 'dfs', 'dijkstra', 'bellman', 'kruskal', 'prim', 'fibonacci', 'knapsack', 'lcs'].includes(algoKey)) {
                    modalViz.renderGraphOrDP(algoKey);
                } else {
                    modalViz.generateArray(15);
                }
            }
        }, 100);
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
        if (modalViz) {
            modalViz.stop();
            modalViz = null;
        }
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    modalTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            modalTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.modal-tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab + 'Tab').classList.add('active');
        });
    });

    document.getElementById('modalGenerate')?.addEventListener('click', () => {
        if (modalViz) {
            if (['bfs', 'dfs', 'dijkstra', 'bellman', 'kruskal', 'prim', 'fibonacci', 'knapsack', 'lcs'].includes(currentModalAlgo)) {
                modalViz.renderGraphOrDP(currentModalAlgo);
            } else {
                modalViz.generateArray(15);
            }
        }
    });

    document.getElementById('modalRun')?.addEventListener('click', () => {
        if (modalViz && currentModalAlgo) {
            modalViz.run(currentModalAlgo);
        }
    });

    document.getElementById('modalReset')?.addEventListener('click', () => {
        if (modalViz) modalViz.reset();
    });

    document.getElementById('copyBtn')?.addEventListener('click', () => {
        const code = document.getElementById('codeContent').textContent;
        navigator.clipboard.writeText(code).then(() => {
            const btn = document.getElementById('copyBtn');
            btn.textContent = '✅ Copied!';
            setTimeout(() => { btn.textContent = '📋 Copy Code'; }, 2000);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.algo-card, .learn-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            navbar.style.background = 'hsla(230, 25%, 8%, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        } else {
            navbar.style.background = 'hsla(230, 25%, 8%, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    console.log('🚀 AlgoViz Pro loaded - Set array size, generate, set target, run!');
});

// Innovative Particle System for Background
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.fillStyle = 'rgba(102, 126, 234, 0.4)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 100) {
                    ctx.strokeStyle = `rgba(102, 126, 234, ${0.15 * (1 - dist / 100)})`;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

// Handle Login Transition
function handleLogin() {
    const loginForm = document.getElementById('loginForm');
    const loginScreen = document.getElementById('loginScreen');
    const mainApp = document.getElementById('mainApp');

    if (!loginForm) return;

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const card = document.querySelector('.login-card');
        card.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        card.style.opacity = '0';
        card.style.transform = 'scale(1.1) translateY(-20px)';
        card.style.filter = 'blur(10px)';

        setTimeout(() => {
            loginScreen.style.transition = 'all 0.8s ease';
            loginScreen.style.opacity = '0';
            setTimeout(() => {
                loginScreen.style.display = 'none';
                mainApp.style.display = 'block';
                mainApp.style.opacity = '1';
                // Trigger scroll into view for hero
                window.scrollTo(0, 0);
            }, 800);
        }, 600);
    });
}
