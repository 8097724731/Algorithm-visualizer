// Enhanced Visualization Engine with Real-World Examples

class Visualizer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.array = [];
        this.isRunning = false;
        this.isPaused = false;
        this.speed = 5;
        this.comparisons = 0;
        this.swaps = 0;
        this.startTime = 0;

        // Pathfinding Grid State
        this.grid = [];
        this.gridRows = 15;
        this.gridCols = 30;
        this.startNode = { r: 7, c: 5 };
        this.targetNode = { r: 7, c: 25 };
        this.audioCtx = null;
        this.isAudioEnabled = false;
    }

    setSpeed(speed) { this.speed = speed; }
    getDelay() { return Math.max(30, 500 - (this.speed * 45)); }
    async sleep(ms) { return new Promise(r => setTimeout(r, ms || this.getDelay())); }

    initAudio() {
        if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        this.isAudioEnabled = !this.isAudioEnabled;
        return this.isAudioEnabled;
    }

    playTone(freq, type = 'sine', duration = 0.08) {
        if (!this.isAudioEnabled || !this.audioCtx) return;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
        gain.gain.setValueAtTime(0.05, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + duration);
    }

    initGrid() {
        const container = document.getElementById('gridContainer');
        if (!container) return;
        container.style.display = 'grid';
        container.style.setProperty('--cols', this.gridCols);
        container.innerHTML = '';
        this.grid = [];

        for (let r = 0; r < this.gridRows; r++) {
            this.grid[r] = [];
            for (let c = 0; c < this.gridCols; c++) {
                const isStart = r === this.startNode.r && c === this.startNode.c;
                const isTarget = r === this.targetNode.r && c === this.targetNode.c;
                this.grid[r][c] = { r, c, isWall: false, visited: false, isPath: false };

                const cell = document.createElement('div');
                cell.className = `grid-cell ${isStart ? 'start' : ''} ${isTarget ? 'target' : ''}`;
                cell.id = `cell-${r}-${c}`;
                cell.onclick = () => this.toggleWall(r, c);
                container.appendChild(cell);
            }
        }
    }

    toggleWall(r, c) {
        if (this.isRunning) return;
        if ((r === this.startNode.r && c === this.startNode.c) || (r === this.targetNode.r && c === this.targetNode.c)) return;
        this.grid[r][c].isWall = !this.grid[r][c].isWall;
        document.getElementById(`cell-${r}-${c}`).classList.toggle('wall');
        this.playTone(200, 'square', 0.05);
    }

    generateArray(size = 25, min = 20, max = 280) {
        this.array = Array.from({ length: size }, () =>
            Math.floor(Math.random() * (max - min + 1)) + min
        );
        this.renderBars();
        this.resetStats();
        return this.array;
    }

    resetStats() {
        this.comparisons = 0;
        this.swaps = 0;
        this.updateStats();
        this.setStatus('Ready', 'ready');
    }

    updateStats() {
        const els = {
            comparisons: document.getElementById('comparisons'),
            swaps: document.getElementById('swaps'),
            timeElapsed: document.getElementById('timeElapsed')
        };
        if (els.comparisons) els.comparisons.textContent = this.comparisons;
        if (els.swaps) els.swaps.textContent = this.swaps;
        if (els.timeElapsed) els.timeElapsed.textContent = (this.startTime ? Date.now() - this.startTime : 0) + 'ms';
    }

    setStatus(status, type) {
        const el = document.getElementById('status');
        if (el) {
            el.textContent = status;
            el.className = 'info-value status-' + type;
        }
    }

    renderBars(highlights = {}) {
        const maxVal = Math.max(...this.array);
        const barWidth = Math.max(12, Math.min(35, (this.container.offsetWidth - 100) / this.array.length - 6));

        this.container.innerHTML = `
            <div class="bars-container">
                ${this.array.map((val, i) => {
            let className = 'bar';
            if (highlights.comparing?.includes(i)) className += ' comparing';
            if (highlights.swapping?.includes(i)) className += ' swapping';
            if (highlights.sorted?.includes(i)) className += ' sorted';
            if (highlights.found?.includes(i)) className += ' found';
            if (highlights.searching?.includes(i)) className += ' searching';
            if (highlights.pivot === i) className += ' pivot';
            if (highlights.minimum === i) className += ' minimum';
            if (highlights.key === i) className += ' key';

            const height = (val / maxVal) * 260;
            return `
                        <div class="${className}" style="height: ${height}px; width: ${barWidth}px;">
                            <span class="bar-value">${val}</span>
                        </div>
                    `;
        }).join('')}
            </div>
        `;
    }

    // BUBBLE SORT - Like bubbles rising in water
    async bubbleSort() {
        const arr = [...this.array];
        const n = arr.length;

        for (let i = 0; i < n; i++) {
            let swapped = false;

            for (let j = 0; j < n - i - 1; j++) {
                if (!this.isRunning) return;

                this.comparisons++;
                this.array = [...arr];
                this.renderBars({ comparing: [j, j + 1] });
                await this.sleep();

                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    this.swaps++;
                    this.array = [...arr];
                    this.renderBars({ swapping: [j, j + 1] });
                    await this.sleep();
                    swapped = true;
                }
                this.updateStats();
            }

            this.array = [...arr];
            const sorted = Array.from({ length: i + 1 }, (_, k) => n - 1 - k);
            this.renderBars({ sorted });

            if (!swapped) break;
        }

        this.array = [...arr];
        this.renderBars({ sorted: arr.map((_, i) => i) });
    }

    // SELECTION SORT - Finding minimum like selecting best player
    async selectionSort() {
        const arr = [...this.array];
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;

            for (let j = i + 1; j < n; j++) {
                if (!this.isRunning) return;

                this.comparisons++;
                this.array = [...arr];
                this.renderBars({
                    comparing: [j],
                    minimum: minIdx,
                    sorted: Array.from({ length: i }, (_, k) => k)
                });
                await this.sleep();

                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
                this.updateStats();
            }

            if (minIdx !== i) {
                [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                this.swaps++;
                this.array = [...arr];
                this.renderBars({
                    swapping: [i, minIdx],
                    sorted: Array.from({ length: i }, (_, k) => k)
                });
                await this.sleep();
            }
        }

        this.array = [...arr];
        this.renderBars({ sorted: arr.map((_, i) => i) });
    }

    // INSERTION SORT - Like sorting cards in hand
    async insertionSort() {
        const arr = [...this.array];
        const n = arr.length;

        for (let i = 1; i < n; i++) {
            const key = arr[i];
            let j = i - 1;

            this.array = [...arr];
            this.renderBars({ key: i, sorted: Array.from({ length: i }, (_, k) => k) });
            await this.sleep();

            while (j >= 0 && arr[j] > key) {
                if (!this.isRunning) return;

                this.comparisons++;
                arr[j + 1] = arr[j];
                this.swaps++;
                this.array = [...arr];
                this.renderBars({ swapping: [j, j + 1], key: j });
                await this.sleep();
                j--;
                this.updateStats();
            }

            arr[j + 1] = key;
            this.array = [...arr];
        }

        this.renderBars({ sorted: arr.map((_, i) => i) });
    }

    // MERGE SORT
    async mergeSort() {
        const arr = [...this.array];
        await this.mergeSortHelper(arr, 0, arr.length - 1);
        this.array = [...arr];
        this.renderBars({ sorted: arr.map((_, i) => i) });
    }

    async mergeSortHelper(arr, left, right) {
        if (!this.isRunning || left >= right) return;
        const mid = Math.floor((left + right) / 2);
        await this.mergeSortHelper(arr, left, mid);
        await this.mergeSortHelper(arr, mid + 1, right);
        await this.merge(arr, left, mid, right);
    }

    async merge(arr, left, mid, right) {
        const leftArr = arr.slice(left, mid + 1);
        const rightArr = arr.slice(mid + 1, right + 1);
        let i = 0, j = 0, k = left;

        while (i < leftArr.length && j < rightArr.length) {
            if (!this.isRunning) return;
            this.comparisons++;

            if (leftArr[i] <= rightArr[j]) {
                arr[k] = leftArr[i]; i++;
            } else {
                arr[k] = rightArr[j]; j++;
            }

            this.swaps++;
            this.array = [...arr];
            this.renderBars({ swapping: [k], comparing: Array.from({ length: right - left + 1 }, (_, x) => left + x) });
            await this.sleep();
            k++;
            this.updateStats();
        }

        while (i < leftArr.length) { arr[k++] = leftArr[i++]; }
        while (j < rightArr.length) { arr[k++] = rightArr[j++]; }
        this.array = [...arr];
    }

    // QUICK SORT
    async quickSort() {
        const arr = [...this.array];
        await this.quickSortHelper(arr, 0, arr.length - 1);
        this.array = [...arr];
        this.renderBars({ sorted: arr.map((_, i) => i) });
    }

    async quickSortHelper(arr, low, high) {
        if (!this.isRunning || low >= high) return;
        const pi = await this.partition(arr, low, high);
        await this.quickSortHelper(arr, low, pi - 1);
        await this.quickSortHelper(arr, pi + 1, high);
    }

    async partition(arr, low, high) {
        const pivot = arr[high];
        let i = low - 1;

        for (let j = low; j < high; j++) {
            if (!this.isRunning) return high;

            this.comparisons++;
            this.array = [...arr];
            this.renderBars({ comparing: [j], pivot: high });
            await this.sleep();

            if (arr[j] < pivot) {
                i++;
                [arr[i], arr[j]] = [arr[j], arr[i]];
                this.swaps++;
                this.array = [...arr];
                this.renderBars({ swapping: [i, j], pivot: high });
                await this.sleep();
            }
            this.updateStats();
        }

        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        this.swaps++;
        return i + 1;
    }

    // HEAP SORT
    async heapSort() {
        const arr = [...this.array];
        const n = arr.length;

        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            await this.heapify(arr, n, i);
        }

        for (let i = n - 1; i > 0; i--) {
            if (!this.isRunning) return;
            [arr[0], arr[i]] = [arr[i], arr[0]];
            this.swaps++;
            this.array = [...arr];
            this.renderBars({ swapping: [0, i], sorted: Array.from({ length: n - i }, (_, k) => n - 1 - k) });
            await this.sleep();
            this.updateStats();
            await this.heapify(arr, i, 0);
        }

        this.array = [...arr];
        this.renderBars({ sorted: arr.map((_, i) => i) });
    }

    async heapify(arr, n, i) {
        let largest = i;
        const left = 2 * i + 1, right = 2 * i + 2;

        if (left < n && arr[left] > arr[largest]) largest = left;
        if (right < n && arr[right] > arr[largest]) largest = right;

        if (largest !== i) {
            if (!this.isRunning) return;
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            this.swaps++;
            this.comparisons += 2;
            this.array = [...arr];
            this.renderBars({ swapping: [i, largest] });
            await this.sleep();
            this.updateStats();
            await this.heapify(arr, n, largest);
        }
    }

    // BINARY SEARCH
    async binarySearch(target) {
        const arr = [...this.array].sort((a, b) => a - b);
        this.array = arr;
        this.renderBars();
        await this.sleep(500);

        let left = 0, right = arr.length - 1;

        while (left <= right) {
            if (!this.isRunning) return -1;

            const mid = Math.floor((left + right) / 2);
            this.comparisons++;
            this.renderBars({ searching: [mid], comparing: [...Array(right - left + 1).keys()].map(x => x + left) });
            await this.sleep();
            this.updateStats();

            if (arr[mid] === target) {
                this.renderBars({ found: [mid] });
                return mid;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }

    // LINEAR SEARCH
    async linearSearch(target) {
        for (let i = 0; i < this.array.length; i++) {
            if (!this.isRunning) return -1;

            this.comparisons++;
            this.renderBars({ searching: [i] });
            await this.sleep();
            this.updateStats();

            if (this.array[i] === target) {
                this.renderBars({ found: [i] });
                return i;
            }
        }
        return -1;
    }

    // Unified Launch Control for All Algorithms
    async run(algoType, target) {
        if (this.isRunning) return;
        this.startTime = Date.now();

        if (algoType === 'astar') {
            await this.runAStarGrid();
        } else if (algoType === 'dijkstra_grid') {
            await this.runDijkstraGrid();
        } else if (['bfs', 'dfs', 'dijkstra', 'bellman', 'kruskal', 'prim'].includes(algoType)) {
            await this.runGraphAlgorithm(algoType);
        } else if (algoType === 'fibonacci') {
            await this.runFibonacci(10);
        } else if (algoType === 'knapsack') {
            await this.runKnapsack();
        } else if (algoType === 'lcs') {
            await this.runLCS();
        } else {
            // Sorting/Searching Visualization
            this.isRunning = true;
            this.setStatus('Running...', 'running');
            try {
                if (target !== undefined && target !== null && target !== '') {
                    switch (algoType) {
                        case 'bubble': await this.bubbleSortWithTarget(Number(target)); break;
                        case 'selection': await this.selectionSortWithTarget(Number(target)); break;
                        case 'linear': await this.linearSearchWithTarget(Number(target)); break;
                        case 'binary': await this.binarySearchWithTarget(Number(target)); break;
                        default: await this.bubbleSort(); // fallback
                    }
                } else {
                    switch (algoType) {
                        case 'bubble': await this.bubbleSort(); break;
                        case 'selection': await this.selectionSort(); break;
                        case 'insertion': await this.insertionSort(); break;
                        case 'merge': await this.mergeSort(); break;
                        case 'quick': await this.quickSort(); break;
                        case 'heap': await this.heapSort(); break;
                        case 'linear': await this.linearSearch(); break;
                        case 'binary': await this.binarySearch(); break;
                    }
                }
                if (this.isRunning) this.setStatus('Complete!', 'done');
            } catch (e) {
                console.error(e);
                this.setStatus('Error', 'ready');
            }
            this.isRunning = false;
        }
        this.updateStats();
    }

    // Run sorting with target value highlight
    async runWithTarget(algoType, target) {
        if (this.isRunning) return;

        this.isRunning = true;
        this.startTime = Date.now();
        this.currentTarget = target;
        this.setStatus(target ? `Sorting... watching ${target}` : 'Sorting...', 'running');

        try {
            switch (algoType) {
                case 'bubble': await this.bubbleSortWithTarget(target); break;
                case 'selection': await this.selectionSortWithTarget(target); break;
                case 'insertion': await this.insertionSortWithTarget(target); break;
                case 'merge': await this.mergeSortWithTarget(target); break;
                case 'quick': await this.quickSortWithTarget(target); break;
                case 'heap': await this.heapSortWithTarget(target); break;
                default: await this.run(algoType);
            }

            if (this.isRunning) {
                if (target) {
                    const idx = this.array.indexOf(target);
                    this.setStatus(`Done! ${target} is at index ${idx}`, 'done');
                    this.showTargetResult(target, idx);
                } else {
                    this.setStatus('Complete!', 'done');
                }
            }
        } catch (e) {
            console.error(e);
            this.setStatus('Error', 'ready');
        }

        this.isRunning = false;
        this.updateStats();
    }

    // Show target result in sorting
    showTargetResult(target, index) {
        const existing = this.container.querySelector('.search-result');
        if (existing) existing.remove();

        if (index !== -1 && target) {
            const msg = document.createElement('div');
            msg.className = 'search-result found';
            msg.innerHTML = `✅ ${target} sorted to index ${index}!`;
            this.container.appendChild(msg);
        }
    }

    // Bubble Sort with target tracking
    async bubbleSortWithTarget(target) {
        const arr = [...this.array];
        const n = arr.length;

        for (let i = 0; i < n; i++) {
            let swapped = false;

            for (let j = 0; j < n - i - 1; j++) {
                if (!this.isRunning) return;

                this.comparisons++;
                const targetIdx = arr.indexOf(target);
                this.array = [...arr];
                this.renderBarsWithHighlight({ comparing: [j, j + 1], target: targetIdx });
                await this.sleep();

                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    this.swaps++;
                    this.array = [...arr];
                    const newTargetIdx = arr.indexOf(target);
                    this.renderBarsWithHighlight({ swapping: [j, j + 1], target: newTargetIdx });
                    await this.sleep();
                    swapped = true;
                }
                this.updateStats();
            }

            this.array = [...arr];
            const sorted = Array.from({ length: i + 1 }, (_, k) => n - 1 - k);
            const targetIdx = arr.indexOf(target);
            this.renderBarsWithHighlight({ sorted, target: targetIdx });

            if (!swapped) break;
        }

        this.array = [...arr];
        this.renderBarsWithHighlight({ sorted: arr.map((_, i) => i), target: arr.indexOf(target) });
    }

    // Selection Sort with target tracking
    async selectionSortWithTarget(target) {
        const arr = [...this.array];
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;

            for (let j = i + 1; j < n; j++) {
                if (!this.isRunning) return;

                this.comparisons++;
                const targetIdx = arr.indexOf(target);
                this.array = [...arr];
                this.renderBarsWithHighlight({
                    comparing: [j],
                    minimum: minIdx,
                    sorted: Array.from({ length: i }, (_, k) => k),
                    target: targetIdx
                });
                await this.sleep();

                if (arr[j] < arr[minIdx]) minIdx = j;
                this.updateStats();
            }

            if (minIdx !== i) {
                [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                this.swaps++;
                this.array = [...arr];
                const targetIdx = arr.indexOf(target);
                this.renderBarsWithHighlight({
                    swapping: [i, minIdx],
                    sorted: Array.from({ length: i }, (_, k) => k),
                    target: targetIdx
                });
                await this.sleep();
            }
        }

        this.array = [...arr];
        this.renderBarsWithHighlight({ sorted: arr.map((_, i) => i), target: arr.indexOf(target) });
    }

    // Other sorting methods with target (simplified versions)
    async insertionSortWithTarget(target) {
        await this.insertionSort();
        this.renderBarsWithHighlight({ sorted: this.array.map((_, i) => i), target: this.array.indexOf(target) });
    }

    async mergeSortWithTarget(target) {
        await this.mergeSort();
        this.renderBarsWithHighlight({ sorted: this.array.map((_, i) => i), target: this.array.indexOf(target) });
    }

    async quickSortWithTarget(target) {
        await this.quickSort();
        this.renderBarsWithHighlight({ sorted: this.array.map((_, i) => i), target: this.array.indexOf(target) });
    }

    async heapSortWithTarget(target) {
        await this.heapSort();
        this.renderBarsWithHighlight({ sorted: this.array.map((_, i) => i), target: this.array.indexOf(target) });
    }

    // Render bars with target highlight
    renderBarsWithHighlight(highlights = {}) {
        const maxVal = Math.max(...this.array);
        const barWidth = Math.max(12, Math.min(35, (this.container.offsetWidth - 100) / this.array.length - 6));

        this.container.innerHTML = `
            <div class="bars-container">
                ${this.array.map((val, i) => {
            let className = 'bar';
            if (highlights.comparing?.includes(i)) className += ' comparing';
            if (highlights.swapping?.includes(i)) className += ' swapping';
            if (highlights.sorted?.includes(i)) className += ' sorted';
            if (highlights.minimum === i) className += ' minimum';
            if (highlights.target === i) className += ' target';

            const height = (val / maxVal) * 260;
            return `
                        <div class="${className}" style="height: ${height}px; width: ${barWidth}px;">
                            <span class="bar-value">${val}</span>
                        </div>
                    `;
        }).join('')}
            </div>
        `;
    }

    // Run search with user-provided target
    async runSearch(algoType, target) {
        if (this.isRunning) return;

        this.isRunning = true;
        this.startTime = Date.now();
        this.resetStats();
        this.setStatus('Searching for ' + target + '...', 'running');

        let result = -1;

        try {
            if (algoType === 'binary') {
                result = await this.binarySearchWithTarget(target);
            } else {
                result = await this.linearSearchWithTarget(target);
            }

            // Show result message
            this.showSearchResult(target, result);

            if (this.isRunning) {
                if (result !== -1) {
                    this.setStatus('Found at index ' + result + '!', 'done');
                } else {
                    this.setStatus('Not Found!', 'ready');
                }
            }
        } catch (e) {
            console.error(e);
            this.setStatus('Error', 'ready');
        }

        this.isRunning = false;
        this.updateStats();
        return result;
    }

    // Show search result message
    showSearchResult(target, index) {
        const existing = this.container.querySelector('.search-result');
        if (existing) existing.remove();

        const msg = document.createElement('div');
        msg.className = 'search-result ' + (index !== -1 ? 'found' : 'not-found');

        if (index !== -1) {
            msg.innerHTML = `🎯 Found ${target} at index ${index}!`;
        } else {
            msg.innerHTML = `❌ Value ${target} not found in array!`;
        }

        this.container.appendChild(msg);
    }

    // Binary search with specific target
    async binarySearchWithTarget(target) {
        // Sort array first
        const arr = [...this.array].sort((a, b) => a - b);
        this.array = arr;
        this.renderBarsWithTarget(target);
        await this.sleep(500);

        let left = 0, right = arr.length - 1;

        while (left <= right) {
            if (!this.isRunning) return -1;

            const mid = Math.floor((left + right) / 2);
            this.comparisons++;

            // Highlight search range and current position
            this.renderBarsWithTarget(target, {
                searching: [mid],
                comparing: [...Array(right - left + 1).keys()].map(x => x + left),
                target: arr.findIndex(v => v === target)
            });
            await this.sleep();
            this.updateStats();

            if (arr[mid] === target) {
                // Found! Highlight with target class
                this.renderBarsWithTarget(target, { found: [mid] });
                return mid;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        // Not found
        this.renderBarsWithTarget(target, { notFound: true });
        return -1;
    }

    // Linear search with specific target
    async linearSearchWithTarget(target) {
        // Show target indicator before starting
        const targetIndex = this.array.findIndex(v => v === target);
        this.renderBarsWithTarget(target, { target: targetIndex });
        await this.sleep(300);

        for (let i = 0; i < this.array.length; i++) {
            if (!this.isRunning) return -1;

            this.comparisons++;
            this.renderBarsWithTarget(target, {
                searching: [i],
                target: targetIndex
            });
            await this.sleep();
            this.updateStats();

            if (this.array[i] === target) {
                this.renderBarsWithTarget(target, { found: [i] });
                return i;
            }
        }

        // Not found
        this.renderBarsWithTarget(target, { notFound: true });
        return -1;
    }

    // Render bars with target highlight
    renderBarsWithTarget(target, highlights = {}) {
        const maxVal = Math.max(...this.array);
        const barWidth = Math.max(12, Math.min(35, (this.container.offsetWidth - 100) / this.array.length - 6));

        // Keep existing search result message if any
        const existingMsg = this.container.querySelector('.search-result');

        this.container.innerHTML = `
            <div class="bars-container">
                ${this.array.map((val, i) => {
            let className = 'bar';
            if (highlights.comparing?.includes(i)) className += ' comparing';
            if (highlights.searching?.includes(i)) className += ' searching';
            if (highlights.found?.includes(i)) className += ' found target';
            if (val === target && !highlights.found) className += ' target';
            if (highlights.notFound && val === target) className += ' not-found';

            const height = (val / maxVal) * 260;
            return `
                        <div class="${className}" style="height: ${height}px; width: ${barWidth}px;" data-value="${val}">
                            <span class="bar-value">${val}</span>
                        </div>
                    `;
        }).join('')}
            </div>
        `;

        // Re-add search result message if it existed
        if (existingMsg) {
            this.container.appendChild(existingMsg);
        }
    }

    renderGraphOrDP(type) {
        this.container.innerHTML = this.getSpecialVisualization(type);
        this.animateVisualization(type);
        this.setStatus('Ready', 'ready');
    }

    getSpecialVisualization(type) {
        if (['bfs', 'dfs', 'dijkstra', 'bellman', 'kruskal', 'prim'].includes(type)) {
            return this.createGraphVisualization(type);
        } else if (['fibonacci', 'knapsack', 'lcs'].includes(type)) {
            return this.createDPVisualization(type);
        }
        return '<div class="viz-placeholder"><span class="viz-icon">🎯</span><p>Click Run to start</p></div>';
    }

    createGraphVisualization(type) {
        const realWorld = {
            bfs: { title: '🏙️ GPS Navigation - Finding Nearby Places', desc: 'BFS finds all places at same distance before going further - like exploring nearby restaurants first!' },
            dfs: { title: '🧩 Maze Solving - Going Deep First', desc: 'DFS explores one complete path before backtracking - like solving a maze by always turning left!' },
            dijkstra: { title: '🗺️ Google Maps - Shortest Route', desc: 'Dijkstra finds fastest route considering road lengths - exactly how GPS works!' },
            bellman: { title: '💱 Currency Exchange - Arbitrage Detection', desc: 'Bellman-Ford handles negative weights - used in forex trading!' },
            kruskal: { title: '🌐 Network Cables - Minimum Wiring', desc: "Kruskal's finds cheapest way to connect all cities with cables!" },
            prim: { title: '🔌 Electrical Grid - Power Distribution', desc: "Prim's builds efficient power grid from a starting station!" }
        };

        const info = realWorld[type];

        return `
            <div class="graph-viz-container">
                <div class="real-world-banner">
                    <h3>${info.title}</h3>
                    <p>${info.desc}</p>
                </div>
                <div class="graph-area" id="graphArea">
                    <svg class="graph-svg" id="graphSvg"></svg>
                    <div class="graph-nodes" id="graphNodes"></div>
                </div>
                <div class="graph-legend">
                    <span class="legend-item"><span class="dot start"></span> Start</span>
                    <span class="legend-item"><span class="dot visited"></span> Visited</span>
                    <span class="legend-item"><span class="dot current"></span> Current</span>
                    <span class="legend-item"><span class="dot path"></span> Path/MST</span>
                </div>
            </div>
        `;
    }

    createDPVisualization(type) {
        const realWorld = {
            fibonacci: {
                title: '🐰 Rabbit Population Growth',
                desc: 'Fibonacci sequence models how rabbit populations grow each month!',
                example: 'Month 1: 1 pair → Month 2: 1 pair → Month 3: 2 pairs → Month 4: 3 pairs → Month 5: 5 pairs...'
            },
            knapsack: {
                title: '🎒 Packing for a Trip',
                desc: 'Which items to pack in limited bag space for maximum value?',
                example: 'Bag: 10kg | Laptop(3kg, ₹50k) + Camera(2kg, ₹30k) + Clothes(4kg, ₹10k) = Best combination!'
            },
            lcs: {
                title: '🧬 DNA Sequence Matching',
                desc: 'Finding common patterns in DNA for genetic research!',
                example: 'DNA1: AGGTAB | DNA2: GXTXAYB | Common: GTAB (useful for finding genetic diseases)'
            }
        };

        const info = realWorld[type];

        if (type === 'fibonacci') {
            return `
                <div class="dp-viz-container">
                    <div class="real-world-banner">
                        <h3>${info.title}</h3>
                        <p>${info.desc}</p>
                    </div>
                    <div class="fib-visual">
                        <div class="fib-tree" id="fibTree"></div>
                        <div class="fib-table">
                            <div class="fib-row header">
                                ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<div class="fib-cell">n=${i}</div>`).join('')}
                            </div>
                            <div class="fib-row values" id="fibValues">
                                ${[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55].map(v => `<div class="fib-cell">${v}</div>`).join('')}
                            </div>
                        </div>
                        <div class="fib-formula">
                            <span class="formula">F(n) = F(n-1) + F(n-2)</span>
                            <span class="example">F(5) = F(4) + F(3) = 3 + 2 = 5</span>
                        </div>
                    </div>
                    <p class="example-text">📝 ${info.example}</p>
                </div>
            `;
        } else if (type === 'knapsack') {
            return `
                <div class="dp-viz-container">
                    <div class="real-world-banner">
                        <h3>${info.title}</h3>
                        <p>${info.desc}</p>
                    </div>
                    <div class="knapsack-visual">
                        <div class="items-list">
                            <div class="item-card" data-weight="2" data-value="3">
                                <span class="item-icon">📱</span>
                                <span class="item-details">Phone<br>2kg | ₹3k</span>
                            </div>
                            <div class="item-card" data-weight="3" data-value="4">
                                <span class="item-icon">💻</span>
                                <span class="item-details">Laptop<br>3kg | ₹4k</span>
                            </div>
                            <div class="item-card" data-weight="4" data-value="5">
                                <span class="item-icon">📷</span>
                                <span class="item-details">Camera<br>4kg | ₹5k</span>
                            </div>
                            <div class="item-card" data-weight="5" data-value="6">
                                <span class="item-icon">🎮</span>
                                <span class="item-details">Console<br>5kg | ₹6k</span>
                            </div>
                        </div>
                        <div class="knapsack-bag">
                            <div class="bag-icon">🎒</div>
                            <div class="bag-capacity">Capacity: 7kg</div>
                            <div class="bag-result">Max Value: ₹9k</div>
                            <div class="bag-items">Best: 💻 + 📷</div>
                        </div>
                    </div>
                    <div class="dp-table-container" id="knapsackTable"></div>
                </div>
            `;
        } else {
            return `
                <div class="dp-viz-container">
                    <div class="real-world-banner">
                        <h3>${info.title}</h3>
                        <p>${info.desc}</p>
                    </div>
                    <div class="lcs-visual">
                        <div class="lcs-strings">
                            <div class="lcs-string">
                                <label>String 1:</label>
                                <div class="string-chars">
                                    ${'ABCDGH'.split('').map(c => `<span class="char">${c}</span>`).join('')}
                                </div>
                            </div>
                            <div class="lcs-string">
                                <label>String 2:</label>
                                <div class="string-chars">
                                    ${'AEDFHR'.split('').map(c => `<span class="char">${c}</span>`).join('')}
                                </div>
                            </div>
                        </div>
                        <div class="lcs-result">
                            <div class="result-box">
                                <span class="result-label">LCS Found:</span>
                                <span class="result-value">ADH</span>
                                <span class="result-length">Length: 3</span>
                            </div>
                        </div>
                        <div class="lcs-table" id="lcsTable"></div>
                    </div>
                    <p class="example-text">📝 ${info.example}</p>
                </div>
            `;
        }
    }

    // REAL DYNAMIC GRAPH IMPLEMENTATION
    async runGraphAlgorithm(type) {
        if (this.isRunning) return;
        this.isRunning = true;
        this.setStatus(`Running ${type.toUpperCase()}...`, 'running');

        const graphNodes = [
            { id: 'A', x: 180, y: 40 }, { id: 'B', x: 80, y: 120 },
            { id: 'C', x: 280, y: 120 }, { id: 'D', x: 50, y: 220 },
            { id: 'E', x: 180, y: 200 }, { id: 'F', x: 310, y: 220 }
        ];

        const graphEdges = [
            { from: 'A', to: 'B', w: 4 }, { from: 'A', to: 'C', w: 2 },
            { from: 'B', to: 'D', w: 3 }, { from: 'B', to: 'E', w: 1 },
            { from: 'C', to: 'E', w: 5 }, { from: 'C', to: 'F', w: 2 },
            { from: 'D', to: 'E', w: 2 }, { from: 'E', to: 'F', w: 3 }
        ];

        const adj = {};
        graphNodes.forEach(n => adj[n.id] = []);
        graphEdges.forEach(e => {
            adj[e.from].push({ to: e.to, w: e.w });
            adj[e.to].push({ to: e.from, w: e.w }); // Undirected
        });

        const visited = new Set();
        const order = [];
        const pathEdges = [];

        if (type === 'bfs') {
            const q = ['A'];
            visited.add('A');
            while (q.length > 0) {
                if (!this.isRunning) return;
                const u = q.shift();
                order.push(u);
                await this.highlightNode(u, 'current');
                for (let edge of adj[u]) {
                    if (!visited.has(edge.to)) {
                        visited.add(edge.to);
                        q.push(edge.to);
                        pathEdges.push({ from: u, to: edge.to });
                    }
                }
                await this.sleep(400);
            }
        } else if (type === 'dfs') {
            const stack = ['A'];
            while (stack.length > 0) {
                if (!this.isRunning) return;
                const u = stack.pop();
                if (visited.has(u)) continue;
                visited.add(u);
                order.push(u);
                await this.highlightNode(u, 'current');
                for (let edge of adj[u]) {
                    if (!visited.has(edge.to)) {
                        stack.push(edge.to);
                        pathEdges.push({ from: u, to: edge.to });
                    }
                }
                await this.sleep(400);
            }
        } else if (type === 'dijkstra') {
            const dist = {};
            const parent = {};
            graphNodes.forEach(n => dist[n.id] = Infinity);
            dist['A'] = 0;
            const q = ['A'];

            while (q.length > 0) {
                q.sort((a, b) => dist[a] - dist[b]);
                const u = q.shift();
                if (visited.has(u)) continue;
                visited.add(u);
                order.push(u);
                await this.highlightNode(u, 'current');

                for (let edge of adj[u]) {
                    const alt = dist[u] + edge.w;
                    if (alt < dist[edge.to]) {
                        dist[edge.to] = alt;
                        parent[edge.to] = u;
                        if (!visited.has(edge.to)) q.push(edge.to);
                        pathEdges.push({ from: u, to: edge.to });
                    }
                }
                await this.sleep(400);
            }
        }

        this.setStatus('Traversal Complete!', 'done');
        this.isRunning = false;
    }

    async highlightNode(id, className) {
        const el = document.getElementById(`node-${id}`);
        if (el) {
            el.classList.add(className);
            await this.sleep(300);
            if (className === 'current') {
                el.classList.remove('current');
                el.classList.add('visited');
            }
        }
    }

    // REAL DP IMPLEMENTATION - FIBONACCI
    async runFibonacci(n = 10) {
        if (this.isRunning) return;
        this.isRunning = true;
        this.setStatus('Calculating Fibonacci...', 'running');

        const fib = [0, 1];
        const cells = document.getElementById('fibValues');
        if (!cells) return;
        cells.innerHTML = '<div class="fib-cell computed">0</div><div class="fib-cell computed">1</div>';

        for (let i = 2; i <= n; i++) {
            if (!this.isRunning) return;
            fib[i] = fib[i - 1] + fib[i - 2];
            const cell = document.createElement('div');
            cell.className = 'fib-cell';
            cell.textContent = fib[i];
            cells.appendChild(cell);
            await this.sleep(300);
            cell.classList.add('computed');
            this.comparisons++;
            this.updateStats();
        }
        this.setStatus(`F(${n}) = ${fib[n]}`, 'done');
        this.isRunning = false;
    }

    // REAL DP IMPLEMENTATION - KNAPSACK
    async runKnapsack() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.setStatus('Solving Knapsack Problem...', 'running');

        const capacity = 7;
        const items = [
            { name: 'Phone', w: 2, v: 3, icon: '📱' },
            { name: 'Laptop', w: 3, v: 4, icon: '💻' },
            { name: 'Camera', w: 4, v: 5, icon: '📷' },
            { name: 'Console', w: 5, v: 6, icon: '🎮' }
        ];

        const n = items.length;
        const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

        // Render empty table
        const tableContainer = document.getElementById('knapsackTable');
        if (tableContainer) {
            tableContainer.innerHTML = `
                <table class="dp-table">
                    <tr><th></th>${Array.from({ length: capacity + 1 }, (_, i) => `<th>${i}kg</th>`).join('')}</tr>
                    ${items.map((item, i) => `
                        <tr id="knapsack-row-${i}">
                            <td>${item.icon}</td>
                            ${Array.from({ length: capacity + 1 }, (_, j) => `<td id="kp-${i}-${j}">0</td>`).join('')}
                        </tr>
                    `).join('')}
                </table>
            `;
        }

        for (let i = 1; i <= n; i++) {
            const item = items[i - 1];
            for (let w = 0; w <= capacity; w++) {
                if (!this.isRunning) return;

                const cell = document.getElementById(`kp-${i - 1}-${w}`);
                if (cell) cell.classList.add('considering');
                await this.sleep(150);

                if (item.w <= w) {
                    dp[i][w] = Math.max(item.v + dp[i - 1][w - item.w], dp[i - 1][w]);
                } else {
                    dp[i][w] = dp[i - 1][w];
                }

                if (cell) {
                    cell.textContent = dp[i][w];
                    cell.classList.remove('considering');
                    cell.classList.add('computed');
                }
                this.comparisons++;
                this.updateStats();
            }
        }
        this.setStatus(`Max Value: ₹${dp[n][capacity]}k`, 'done');
        this.isRunning = false;
    }

    // REAL DP IMPLEMENTATION - LCS
    async runLCS() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.setStatus('Finding Longest Common Subsequence...', 'running');

        const s1 = "ABCDGH";
        const s2 = "AEDFHR";
        const n = s1.length, m = s2.length;
        const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

        const tableContainer = document.getElementById('lcsTable');
        if (tableContainer) {
            tableContainer.innerHTML = `
                <table class="dp-table">
                    <tr><th></th><th>-</th>${s2.split('').map(c => `<th>${c}</th>`).join('')}</tr>
                    ${s1.split('').map((c, i) => `
                        <tr>
                            <th>${c}</th>
                            ${Array.from({ length: m + 1 }, (_, j) => `<td id="lcs-${i}-${j}">0</td>`).join('')}
                        </tr>
                    `).join('')}
                </table>
            `;
        }

        for (let i = 1; i <= n; i++) {
            for (let j = 1; j <= m; j++) {
                if (!this.isRunning) return;

                const cell = document.getElementById(`lcs-${i - 1}-${j - 1}`);
                if (cell) cell.classList.add('considering');
                await this.sleep(150);

                if (s1[i - 1] === s2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                    if (cell) cell.classList.add('matched');
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }

                if (cell) {
                    cell.textContent = dp[i][j];
                    cell.classList.remove('considering');
                    cell.classList.add('computed');
                }
                this.comparisons++;
                this.updateStats();
            }
        }
        this.setStatus(`LCS Length: ${dp[n][m]}`, 'done');
        this.isRunning = false;
    }

    // Cleaned up the file by removing redundant run definition

    async runDijkstraGrid() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.setStatus('Running Dijkstra Grid...', 'running');

        const q = [this.grid[this.startNode.r][this.startNode.c]];
        const dist = {};
        const cameFrom = {};
        this.grid.flat().forEach(node => dist[`${node.r},${node.c}`] = Infinity);
        dist[`${this.startNode.r},${this.startNode.c}`] = 0;

        while (q.length > 0) {
            if (!this.isRunning) return;
            q.sort((a, b) => dist[`${a.r},${a.c}`] - dist[`${b.r},${b.c}`]);
            const current = q.shift();

            if (current.r === this.targetNode.r && current.c === this.targetNode.c) {
                await this.drawPath(cameFrom, current);
                this.setStatus('Path Found!', 'done');
                this.isRunning = false;
                return;
            }

            const neighbors = this.getNeighbors(current);
            for (let next of neighbors) {
                if (next.isWall) continue;
                const newDist = dist[`${current.r},${current.c}`] + 1;
                if (newDist < dist[`${next.r},${next.c}`]) {
                    dist[`${next.r},${next.c}`] = newDist;
                    cameFrom[`${next.r},${next.c}`] = current;
                    q.push(next);
                    document.getElementById(`cell-${next.r}-${next.c}`).classList.add('visited');
                    this.playTone(300 + newDist * 5, 'sine', 0.02);
                }
            }
            await this.sleep(10);
        }
        this.setStatus('No Path!', 'ready');
        this.isRunning = false;
    }

    stop() {
        this.isRunning = false;
        this.setStatus('Stopped', 'ready');
    }

    async runAStarGrid() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.setStatus('Running A* Pathfinding...', 'running');

        const openSet = [this.grid[this.startNode.r][this.startNode.c]];
        const closedSet = new Set();

        const gScore = {}; // Cost from start
        const fScore = {}; // Estimated total cost
        const cameFrom = {};

        this.grid.flat().forEach(node => {
            const key = `${node.r},${node.c}`;
            gScore[key] = Infinity;
            fScore[key] = Infinity;
        });

        const startKey = `${this.startNode.r},${this.startNode.c}`;
        gScore[startKey] = 0;
        fScore[startKey] = this.heuristic(this.startNode, this.targetNode);

        while (openSet.length > 0) {
            if (!this.isRunning) return;

            // Get node with lowest fScore
            openSet.sort((a, b) => fScore[`${a.r},${a.c}`] - fScore[`${b.r},${b.c}`]);
            const current = openSet.shift();
            const currKey = `${current.r},${current.c}`;

            if (current.r === this.targetNode.r && current.c === this.targetNode.c) {
                await this.drawPath(cameFrom, current);
                this.setStatus('Path Found!', 'done');
                this.isRunning = false;
                return;
            }

            closedSet.add(currKey);
            if (currKey !== startKey) {
                document.getElementById(`cell-${current.r}-${current.c}`).classList.add('visited');
                this.playTone(400 + current.r * 10, 'sine', 0.03);
            }
            await this.sleep(20);

            const neighbors = this.getNeighbors(current);
            for (let neighbor of neighbors) {
                const neighKey = `${neighbor.r},${neighbor.c}`;
                if (closedSet.has(neighKey) || neighbor.isWall) continue;

                const tentativeGScore = gScore[currKey] + 1;
                if (tentativeGScore < gScore[neighKey]) {
                    cameFrom[neighKey] = current;
                    gScore[neighKey] = tentativeGScore;
                    fScore[neighKey] = gScore[neighKey] + this.heuristic(neighbor, this.targetNode);
                    if (!openSet.includes(neighbor)) {
                        openSet.push(neighbor);
                    }
                }
            }
        }
        this.setStatus('No Path Found!', 'ready');
        this.isRunning = false;
    }

    heuristic(a, b) {
        return Math.abs(a.r - b.r) + Math.abs(a.c - b.c); // Manhattan distance
    }

    getNeighbors(node) {
        const neighbors = [];
        const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        for (let [dr, dc] of dirs) {
            const nr = node.r + dr, nc = node.c + dc;
            if (nr >= 0 && nr < this.gridRows && nc >= 0 && nc < this.gridCols) {
                neighbors.push(this.grid[nr][nc]);
            }
        }
        return neighbors;
    }

    async drawPath(cameFrom, current) {
        let node = current;
        while (cameFrom[`${node.r},${node.c}`]) {
            node = cameFrom[`${node.r},${node.c}`];
            if (node.r === this.startNode.r && node.c === this.startNode.c) break;
            document.getElementById(`cell-${node.r}-${node.c}`).classList.add('path');
            this.playTone(800 - node.c * 10, 'triangle', 0.05);
            await this.sleep(30);
        }
    }

    reset() {
        this.stop();
        this.generateArray();
    }
}

window.Visualizer = Visualizer;
