// ============================================================
// MODULE 4: ALGO SIMULATION
// ============================================================

class AlgoSimulation {
  constructor(container) {
    this.container = container;
    this.data = this.randomArray(20, 10, 100);
    this.algorithm = 'bubble';
    this.speed = 300;
    this.isRunning = false;
    this.steps = [];
    this.stepIdx = 0;
    this.logs = [];
    this.render();
  }

  randomArray(n, min, max) {
    return Array.from({ length: n }, () => Math.floor(Math.random() * (max - min + 1)) + min);
  }

  render() {
    this.container.innerHTML = `
      <div class="sim-layout">
        <div class="sim-controls">
          <select class="sim-algo-select" id="algo-select" onchange="window._simInst.changeAlgo(this.value)">
            <optgroup label="Sorting">
              <option value="bubble">Bubble Sort</option>
              <option value="selection">Selection Sort</option>
              <option value="insertion">Insertion Sort</option>
              <option value="merge">Merge Sort</option>
              <option value="quick">Quick Sort</option>
            </optgroup>
            <optgroup label="Searching">
              <option value="linear">Linear Search</option>
              <option value="binary">Binary Search</option>
            </optgroup>
          </select>
          <button class="btn-primary btn-sm" id="run-btn" onclick="window._simInst.runSimulation()">▶ Run</button>
          <button class="btn-secondary" onclick="window._simInst.stepForward()" id="step-btn">⏭ Step</button>
          <button class="btn-danger" onclick="window._simInst.stopSimulation()">⏹ Stop</button>
          <button class="btn-ghost" onclick="window._simInst.reset()">🔀 Shuffle</button>
          <div class="speed-control">
            <span class="speed-label">Speed:</span>
            <input class="speed-slider" type="range" min="1" max="5" value="3" 
              oninput="window._simInst.setSpeed(this.value)">
            <span class="speed-label" id="speed-label">Normal</span>
          </div>
          ${this.algorithm.includes('search') ? `
            <input class="viz-input" id="search-target" type="number" placeholder="Search value" style="width:120px">
          ` : ''}
          <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap">
            <span class="tag tag-purple">n = ${this.data.length}</span>
            <span class="tag tag-yellow" id="compare-count">Comparisons: 0</span>
            <span class="tag tag-pink" id="swap-count">Swaps: 0</span>
          </div>
        </div>
        <div class="sim-viz">
          <div id="sim-bars" class="sim-bars"></div>
        </div>
        <div class="sim-step-log">
          <h4>🔍 Step Log</h4>
          <div id="log-entries"></div>
        </div>
      </div>
    `;
    window._simInst = this;
    this.updateBars();
  }

  changeAlgo(algo) {
    this.algorithm = algo;
    this.reset();
    // Show/hide search target input
    const container = document.querySelector('.sim-controls');
    if (container) {
      const existing = document.getElementById('search-target');
      if (algo.includes('search') && !existing) {
        const inp = document.createElement('input');
        inp.className = 'viz-input';
        inp.id = 'search-target';
        inp.type = 'number';
        inp.placeholder = 'Search value';
        inp.style.width = '120px';
        container.insertBefore(inp, container.querySelector('.speed-control'));
      } else if (!algo.includes('search') && existing) {
        existing.remove();
      }
    }
  }

  setSpeed(val) {
    const speedMap = { 1: 800, 2: 500, 3: 300, 4: 150, 5: 60 };
    const labels = { 1: 'Slowest', 2: 'Slow', 3: 'Normal', 4: 'Fast', 5: 'Blazing' };
    this.speed = speedMap[val] || 300;
    const lbl = document.getElementById('speed-label');
    if (lbl) lbl.textContent = labels[val] || 'Normal';
  }

  updateBars(states = {}) {
    const bars = document.getElementById('sim-bars');
    if (!bars) return;
    const maxVal = Math.max(...this.data, 1);
    bars.innerHTML = this.data.map((val, i) => `
      <div class="sim-bar ${states[i] || ''}" style="height:${Math.max(16, (val / maxVal) * 280)}px">
        ${this.data.length <= 25 ? `<span class="sim-bar-val">${val}</span>` : ''}
      </div>
    `).join('');
  }

  addLog(step, msg, type = '') {
    const entries = document.getElementById('log-entries');
    if (!entries) return;
    const div = document.createElement('div');
    div.className = `log-entry latest ${type}`;
    div.innerHTML = `<span class="log-step">#${step}</span><span class="log-msg">${msg}</span>`;
    entries.insertBefore(div, entries.firstChild);
    // Remove 'latest' from previous
    const prev = entries.querySelectorAll('.log-entry.latest');
    if (prev.length > 1) prev[1].classList.remove('latest');
  }

  async runSimulation() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.comparisons = 0;
    this.swaps = 0;
    document.getElementById('log-entries').innerHTML = '';
    
    const runBtn = document.getElementById('run-btn');
    if (runBtn) runBtn.textContent = '⏳ Running...';

    switch (this.algorithm) {
      case 'bubble': await this.bubbleSort(); break;
      case 'selection': await this.selectionSort(); break;
      case 'insertion': await this.insertionSort(); break;
      case 'merge': await this.mergeSortViz(); break;
      case 'quick': await this.quickSortViz(); break;
      case 'linear': await this.linearSearchViz(); break;
      case 'binary': await this.binarySearchViz(); break;
    }

    if (this.isRunning) {
      this.updateBars(Object.fromEntries(this.data.map((_, i) => [i, 'sorted'])));
      this.addLog('✅', `Done! Comparisons: ${this.comparisons}, Swaps: ${this.swaps}`);
    }
    this.isRunning = false;
    if (runBtn) runBtn.textContent = '▶ Run';
  }

  async bubbleSort() {
    const arr = [...this.data];
    const n = arr.length;
    let step = 0;
    for (let i = 0; i < n - 1 && this.isRunning; i++) {
      for (let j = 0; j < n - i - 1 && this.isRunning; j++) {
        this.comparisons++;
        this.updateCounters();
        const states = {};
        states[j] = 'comparing';
        states[j+1] = 'comparing';
        this.updateBars(states);
        await this.sleep(this.speed);
        
        if (arr[j] > arr[j+1]) {
          [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
          this.swaps++;
          this.updateCounters();
          states[j] = 'swapping';
          states[j+1] = 'swapping';
          this.data = [...arr];
          this.updateBars(states);
          step++;
          if (step % 5 === 0) this.addLog(step, `Swapped arr[${j}]=${arr[j]} ↔ arr[${j+1}]=${arr[j+1]}`);
          await this.sleep(this.speed);
        }
      }
    }
    this.data = arr;
  }

  async selectionSort() {
    const arr = [...this.data];
    const n = arr.length;
    let step = 0;
    for (let i = 0; i < n - 1 && this.isRunning; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n && this.isRunning; j++) {
        this.comparisons++;
        this.updateCounters();
        const states = {};
        states[i] = 'sorted'; states[j] = 'comparing'; states[minIdx] = 'pivot';
        this.updateBars(states);
        await this.sleep(this.speed);
        if (arr[j] < arr[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        this.swaps++;
        this.updateCounters();
        step++;
        this.addLog(step, `Selected min=${arr[i]}, placed at index ${i}`);
      }
      this.data = [...arr];
    }
    this.data = arr;
  }

  async insertionSort() {
    const arr = [...this.data];
    let step = 0;
    for (let i = 1; i < arr.length && this.isRunning; i++) {
      let key = arr[i];
      let j = i - 1;
      const states = {};
      states[i] = 'pivot';
      this.updateBars(states);
      await this.sleep(this.speed);
      
      while (j >= 0 && arr[j] > key && this.isRunning) {
        this.comparisons++;
        this.swaps++;
        this.updateCounters();
        arr[j+1] = arr[j];
        states[j+1] = 'swapping'; states[j] = 'comparing';
        this.data = [...arr];
        this.data[j+1] = arr[j];
        this.updateBars(states);
        await this.sleep(this.speed);
        j--;
      }
      arr[j+1] = key;
      step++;
      if (step % 3 === 0) this.addLog(step, `Inserted ${key} at position ${j+1}`);
      this.data = [...arr];
      this.updateBars({});
    }
  }

  async mergeSortViz() {
    const arr = [...this.data];
    let step = 0;
    const merge = async (arr, l, m, r) => {
      const L = arr.slice(l, m+1), R = arr.slice(m+1, r+1);
      let i = 0, j = 0, k = l;
      while (i < L.length && j < R.length && this.isRunning) {
        this.comparisons++;
        this.updateCounters();
        const states = {};
        states[k] = 'comparing';
        if (L[i] <= R[j]) { arr[k++] = L[i++]; }
        else { arr[k++] = R[j++]; this.swaps++; }
        this.updateCounters();
        this.data = [...arr];
        this.updateBars(states);
        await this.sleep(this.speed);
      }
      while (i < L.length) { arr[k++] = L[i++]; }
      while (j < R.length) { arr[k++] = R[j++]; }
      step++;
      if (step % 3 === 0) this.addLog(step, `Merged subarray [${l}..${m}] and [${m+1}..${r}]`);
      this.data = [...arr];
    };

    const mergeSort = async (arr, l, r) => {
      if (l < r && this.isRunning) {
        const m = Math.floor((l + r) / 2);
        await mergeSort(arr, l, m);
        await mergeSort(arr, m+1, r);
        await merge(arr, l, m, r);
      }
    };
    await mergeSort(arr, 0, arr.length - 1);
    this.data = arr;
  }

  async quickSortViz() {
    const arr = [...this.data];
    let step = 0;
    const partition = async (arr, lo, hi) => {
      let pivot = arr[hi], i = lo - 1;
      const states = {};
      states[hi] = 'pivot';
      for (let j = lo; j < hi && this.isRunning; j++) {
        this.comparisons++;
        this.updateCounters();
        states[j] = 'comparing';
        this.updateBars({ ...states });
        await this.sleep(this.speed);
        delete states[j];
        if (arr[j] <= pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          this.swaps++;
          this.updateCounters();
          this.data = [...arr];
        }
      }
      [arr[i+1], arr[hi]] = [arr[hi], arr[i+1]];
      this.data = [...arr];
      step++;
      this.addLog(step, `Pivot ${pivot} placed at index ${i+1}`);
      this.updateBars({ [i+1]: 'sorted' });
      await this.sleep(this.speed);
      return i + 1;
    };

    const quickSort = async (arr, lo, hi) => {
      if (lo < hi && this.isRunning) {
        const p = await partition(arr, lo, hi);
        await quickSort(arr, lo, p - 1);
        await quickSort(arr, p + 1, hi);
      }
    };
    await quickSort(arr, 0, arr.length - 1);
    this.data = arr;
  }

  async linearSearchViz() {
    const target = parseInt(document.getElementById('search-target')?.value);
    if (isNaN(target)) { this.addLog(1, '⚠️ Enter a search value!'); this.isRunning = false; return; }
    let step = 0;
    for (let i = 0; i < this.data.length && this.isRunning; i++) {
      this.comparisons++;
      this.updateCounters();
      this.updateBars({ [i]: 'comparing' });
      step++;
      this.addLog(step, `Checking index ${i}: arr[${i}] = ${this.data[i]} ${this.data[i] === target ? '✅ FOUND!' : '≠ ' + target}`);
      await this.sleep(this.speed);
      if (this.data[i] === target) {
        this.updateBars({ [i]: 'found' });
        this.isRunning = false;
        return;
      }
    }
    this.addLog(step+1, `❌ ${target} not found in array`);
    this.isRunning = false;
  }

  async binarySearchViz() {
    const sorted = [...this.data].sort((a, b) => a - b);
    this.data = sorted;
    this.updateBars({});
    await this.sleep(500);
    
    const target = parseInt(document.getElementById('search-target')?.value);
    if (isNaN(target)) { this.addLog(1, '⚠️ Enter a search value!'); this.isRunning = false; return; }
    
    let left = 0, right = sorted.length - 1, step = 0;
    while (left <= right && this.isRunning) {
      const mid = Math.floor((left + right) / 2);
      this.comparisons++;
      this.updateCounters();
      step++;
      
      const states = {};
      for (let i = 0; i < left; i++) states[i] = 'sorted';
      for (let i = right+1; i < sorted.length; i++) states[i] = 'sorted';
      states[mid] = 'comparing';
      this.updateBars(states);
      
      this.addLog(step, `mid=${mid}, arr[${mid}]=${sorted[mid]}, target=${target}. Search range [${left}, ${right}]`);
      await this.sleep(this.speed * 1.5);
      
      if (sorted[mid] === target) {
        this.updateBars({ [mid]: 'found' });
        this.addLog(step+1, `✅ Found ${target} at index ${mid}! Total ${step} steps.`);
        this.isRunning = false;
        return;
      }
      if (sorted[mid] < target) left = mid + 1;
      else right = mid - 1;
    }
    this.addLog(step+1, `❌ ${target} not found. Binary search: ${step} steps vs ${sorted.length} for linear!`);
    this.isRunning = false;
  }

  stepForward() {
    // Single step - generate next step of bubble sort
    if (!this._stepState) {
      this._stepState = { i: 0, j: 0, arr: [...this.data], step: 0 };
    }
    const { i, arr } = this._stepState;
    let { j } = this._stepState;
    const n = arr.length;
    
    if (i >= n - 1) { this.updateBars(Object.fromEntries(arr.map((_, k) => [k, 'sorted']))); this._stepState = null; return; }
    
    const states = {};
    states[j] = 'comparing'; states[j+1] = 'comparing';
    this.updateBars(states);
    this.addLog(this._stepState.step++, `Comparing arr[${j}]=${arr[j]} vs arr[${j+1}]=${arr[j+1]}`);
    
    if (arr[j] > arr[j+1]) {
      [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
      states[j] = 'swapping'; states[j+1] = 'swapping';
      this.data = [...arr];
      this.updateBars(states);
    }
    
    j++;
    if (j >= n - i - 1) { this._stepState.i++; this._stepState.j = 0; }
    else { this._stepState.j = j; }
  }

  stopSimulation() { this.isRunning = false; }
  reset() {
    this.isRunning = false;
    this._stepState = null;
    this.data = this.randomArray(20, 10, 100);
    this.comparisons = 0; this.swaps = 0;
    this.updateBars({});
    this.updateCounters();
    if (document.getElementById('log-entries')) document.getElementById('log-entries').innerHTML = '';
  }

  updateCounters() {
    const cc = document.getElementById('compare-count');
    const sc = document.getElementById('swap-count');
    if (cc) cc.textContent = `Comparisons: ${this.comparisons || 0}`;
    if (sc) sc.textContent = `Swaps: ${this.swaps || 0}`;
  }

  sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
}

// ============================================================
// MODULE 5: PRACTICE PLAYGROUND
// ============================================================

class PracticePlayground {
  constructor(container) {
    this.container = container;
    this.currentActivity = 'sort-ll';
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <div class="playground-layout">
        <div class="pg-activities">
          ${[
            { id: 'sort-ll', icon: '🔗', name: 'Arrange Linked List', desc: 'Put nodes in correct order' },
            { id: 'build-bst', icon: '🌳', name: 'Build a BST', desc: 'Insert nodes into BST' },
            { id: 'trace-algo', icon: '🔍', name: 'Trace Algorithm', desc: 'Match algorithm to output' },
          ].map(a => `
            <div class="pg-activity ${a.id === this.currentActivity ? 'active' : ''}" 
              onclick="window._playInst.loadActivity('${a.id}')">
              <span class="pg-icon">${a.icon}</span>
              <div class="pg-name">${a.name}</div>
              <div class="pg-desc">${a.desc}</div>
            </div>
          `).join('')}
        </div>
        <div class="pg-workspace" id="pg-workspace">
          ${this.renderActivity(this.currentActivity)}
        </div>
      </div>
    `;
    window._playInst = this;
    this.initDragDrop();
  }

  loadActivity(id) {
    this.currentActivity = id;
    document.querySelectorAll('.pg-activity').forEach((el, i) => {
      el.classList.toggle('active', ['sort-ll', 'build-bst', 'trace-algo'][i] === id);
    });
    const ws = document.getElementById('pg-workspace');
    if (ws) {
      ws.innerHTML = this.renderActivity(id);
      ws.classList.add('fade-in');
      this.initDragDrop();
    }
  }

  renderActivity(id) {
    switch (id) {
      case 'sort-ll': return this.renderSortLL();
      case 'build-bst': return this.renderBuildBST();
      case 'trace-algo': return this.renderTraceAlgo();
    }
  }

  // Activity 1: Sort Linked List
  renderSortLL() {
    this.llAnswer = [10, 20, 30, 40, 50];
    this.llNodes = this.shuffle([...this.llAnswer]);
    return `
      <h3>🔗 Arrange Linked List Nodes</h3>
      <p class="pg-instruction">Drag and drop the nodes below to arrange them in ascending order (a proper sorted singly linked list):</p>
      <div style="margin-bottom:16px">
        <p style="font-size:0.82rem;color:var(--text-muted)">Shuffled nodes (drag to arrange):</p>
        <div id="ll-source" class="drag-area" style="flex-direction:row;min-height:80px">
          ${this.llNodes.map((v, i) => `
            <div class="drag-node" draggable="true" data-val="${v}" id="node-${v}">
              ${v}
            </div>
          `).join('')}
        </div>
      </div>
      <div style="margin-bottom:24px">
        <p style="font-size:0.82rem;color:var(--text-muted)">Drop here in order (left = head → right = tail):</p>
        <div id="ll-target" class="drag-area" style="flex-direction:row;min-height:80px">
          ${this.llAnswer.map((_, i) => `
            <div class="drop-slot" data-idx="${i}" id="slot-${i}">
              ${i + 1}
            </div>
          `).join('')}
        </div>
      </div>
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <button class="btn-primary" onclick="window._playInst.checkLL()">✅ Check Answer</button>
        <button class="btn-secondary" onclick="window._playInst.resetLL()">🔄 Reset</button>
        <button class="btn-outline" onclick="window._playInst.showLLHint()">💡 Hint</button>
      </div>
      <div class="pg-feedback" id="pg-feedback"></div>
    `;
  }

  initDragDrop() {
    let draggedNode = null;

    document.querySelectorAll('.drag-node').forEach(node => {
      node.addEventListener('dragstart', (e) => {
        draggedNode = e.target;
        e.target.classList.add('dragging');
        e.dataTransfer.setData('text/plain', e.target.dataset.val);
      });
      node.addEventListener('dragend', (e) => {
        e.target.classList.remove('dragging');
      });
    });

    document.querySelectorAll('.drop-slot').forEach(slot => {
      slot.addEventListener('dragover', (e) => {
        e.preventDefault();
        slot.classList.add('hover');
      });
      slot.addEventListener('dragleave', () => slot.classList.remove('hover'));
      slot.addEventListener('drop', (e) => {
        e.preventDefault();
        slot.classList.remove('hover');
        const val = e.dataTransfer.getData('text/plain');
        if (draggedNode) {
          // If slot already has a value, put it back
          const existing = slot.dataset.filledWith;
          if (existing) {
            const sourceSlot = document.querySelector(`[data-filled-with="${existing}"]`);
          }
          slot.innerHTML = `<div class="drag-node" draggable="true" data-val="${val}" style="margin:0">${val}</div>`;
          slot.dataset.filledWith = val;
          slot.classList.add('filled');
          
          // Remove from source
          const src = document.getElementById(`node-${val}`);
          if (src && src !== slot.querySelector('.drag-node')) src.remove();
          
          // Re-init drag on newly placed nodes
          this.initDragDrop();
        }
      });
    });
  }

  checkLL() {
    const slots = document.querySelectorAll('.drop-slot');
    const userArr = [];
    slots.forEach(slot => {
      const val = slot.dataset.filledWith;
      if (val) userArr.push(parseInt(val));
    });

    if (userArr.length !== this.llAnswer.length) {
      this.showFeedback('⚠️ Please fill all slots before checking!', 'wrong');
      return;
    }

    const correct = JSON.stringify(userArr) === JSON.stringify(this.llAnswer);
    if (correct) {
      this.showFeedback(`🎉 Perfect! You correctly arranged the linked list as: ${userArr.join(' → ')} → NULL. This represents a sorted singly linked list where each node's "next" pointer points to the next node!`, 'correct');
      window._appXP = (window._appXP || 0) + 25;
      updateProgressDisplay();
    } else {
      this.showFeedback(`❌ Not quite! Your arrangement: ${userArr.join(' → ')}. The correct sorted order is: ${this.llAnswer.join(' → ')}. Remember, for ascending order, each node should point to the next larger value.`, 'wrong');
    }
  }

  resetLL() {
    this.loadActivity('sort-ll');
  }

  showLLHint() {
    this.showFeedback('💡 Hint: A sorted linked list should go from smallest to largest. Look at the numbers: which is smallest? That should be the HEAD (leftmost). The largest should be the TAIL (rightmost).', 'correct');
  }

  // Activity 2: Build BST
  renderBuildBST() {
    this.bstInsertSequence = [50, 30, 70, 20, 40];
    this.bstUserInserted = [];
    this.bstCurrentIdx = 0;
    return `
      <h3>🌳 Build a Binary Search Tree</h3>
      <p class="pg-instruction">Insert each number below into the BST one by one. For each value, type which direction you'd go from the root (L=Left, R=Right) and click Insert:</p>
      <div style="display:flex;gap:24px;flex-wrap:wrap;margin-bottom:24px">
        <div style="flex:1">
          <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px">Values to insert:</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${this.bstInsertSequence.map((v, i) => `
              <div class="drag-node" id="bst-val-${i}" style="${i === 0 ? 'border-color:var(--accent-cyan)' : ''}">
                ${i === 0 ? '→ ' : ''}${v}
              </div>
            `).join('')}
          </div>
        </div>
        <div style="flex:1;background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:16px;text-align:center">
          <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:8px">BST VISUALIZATION</div>
          <div id="bst-preview">
            <svg width="300" height="200" id="bst-svg">
              <text x="150" y="100" text-anchor="middle" fill="var(--text-muted)" font-size="12">Insert first value to start...</text>
            </svg>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:16px">
        <button class="btn-primary" onclick="window._playInst.bstAutoInsert()">
          ▶ Insert Next: ${this.bstInsertSequence[0]}
        </button>
        <button class="btn-secondary" onclick="window._playInst.resetBST()">🔄 Reset</button>
      </div>
      <div id="bst-log" style="background:rgba(0,0,0,0.2);border-radius:12px;padding:16px;font-size:0.82rem;color:var(--text-secondary);min-height:60px">
        Ready to build BST. Click "Insert Next" to add each value!
      </div>
      <div class="pg-feedback" id="pg-feedback"></div>
    `;
  }

  async bstAutoInsert() {
    if (this.bstCurrentIdx >= this.bstInsertSequence.length) {
      this.showFeedback('🎉 BST completed! All values inserted. The tree maintains BST property: left < parent < right at every node.', 'correct');
      window._appXP = (window._appXP || 0) + 25;
      updateProgressDisplay();
      return;
    }
    
    const val = this.bstInsertSequence[this.bstCurrentIdx];
    this.bstUserInserted.push(val);
    this.bstCurrentIdx++;
    
    // Animate insertion
    const log = document.getElementById('bst-log');
    const root = this.bstUserInserted[0];
    let path = [];
    let curr = this.bstUserInserted[0];
    let tempTree = {};
    this.bstUserInserted.slice(0, -1).forEach(v => {
      let c = this.bstUserInserted[0];
      let parent = null, dir = null;
      while (c !== undefined) {
        parent = c;
        if (val < c) { dir = 'L'; if (!tempTree[`${c}L`]) break; c = tempTree[`${c}L`]; }
        else { dir = 'R'; if (!tempTree[`${c}R`]) break; c = tempTree[`${c}R`]; }
      }
      if (parent && dir) tempTree[`${parent}${dir}`] = val;
    });
    
    let pathDesc = `Inserting ${val}: `;
    let node = this.bstUserInserted[0];
    let pathParts = ['root(' + node + ')'];
    for (let i = 1; i < this.bstUserInserted.length - 1; i++) {
      let v = this.bstUserInserted[i];
      if (val < v) { node = this.bstUserInserted.find((x, j) => j > i && x < v); pathParts.push(`go LEFT`); }
    }
    
    if (log) log.textContent = `✅ Inserted ${val} into BST. ${this.bstCurrentIdx === 1 ? `${val} becomes root.` : `${val} < ${this.bstUserInserted[0]} so goes ${val < this.bstUserInserted[0] ? 'LEFT' : 'RIGHT'} of root.`} Tree so far: [${this.bstUserInserted.join(', ')}]`;
    
    // Update BST preview
    this.updateBSTPreview();
    
    // Update button
    const btn = document.querySelector('.btn-primary');
    if (btn && this.bstCurrentIdx < this.bstInsertSequence.length) {
      btn.textContent = `▶ Insert Next: ${this.bstInsertSequence[this.bstCurrentIdx]}`;
    } else if (btn) {
      btn.textContent = '✅ BST Complete!';
    }
    
    // Highlight current value
    document.querySelectorAll('[id^="bst-val-"]').forEach((el, i) => {
      el.style.borderColor = i === this.bstCurrentIdx ? 'var(--accent-cyan)' : 'rgba(99,102,241,0.4)';
      if (i < this.bstCurrentIdx) el.style.background = 'rgba(16,185,129,0.15)';
      el.innerHTML = (i === this.bstCurrentIdx ? '→ ' : i < this.bstCurrentIdx ? '✓ ' : '') + this.bstInsertSequence[i];
    });
  }

  updateBSTPreview() {
    const svg = document.getElementById('bst-svg');
    if (!svg || !this.bstUserInserted.length) return;
    
    const W = 300, H = 200;
    const buildTree = (vals) => {
      const tree = {};
      const insert = (node, val) => {
        if (!node) return { val, left: null, right: null };
        if (val < node.val) node.left = insert(node.left, val);
        else node.right = insert(node.right, val);
        return node;
      };
      let root = null;
      vals.forEach(v => { root = insert(root, v); });
      return root;
    };
    
    const positions = [];
    const layout = (node, depth, l, r) => {
      if (!node) return;
      const x = ((l + r) / 2) * W;
      const y = 30 + depth * 55;
      positions.push({ val: node.val, x, y });
      if (node.left) {
        const childX = ((l + (l+r)/2) / 2) * W;
        positions.push({ edge: true, x1: x, y1: y, x2: childX, y2: y + 55 });
        layout(node.left, depth+1, l, (l+r)/2);
      }
      if (node.right) {
        const childX = (((l+r)/2 + r) / 2) * W;
        positions.push({ edge: true, x1: x, y1: y, x2: childX, y2: y + 55 });
        layout(node.right, depth+1, (l+r)/2, r);
      }
    };
    
    const root = buildTree(this.bstUserInserted);
    layout(root, 0, 0, 1);
    
    svg.innerHTML = `
      ${positions.filter(p => p.edge).map(e => 
        `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="rgba(99,102,241,0.4)" stroke-width="2"/>`
      ).join('')}
      ${positions.filter(p => !p.edge).map(n => `
        <circle cx="${n.x}" cy="${n.y}" r="20" fill="rgba(99,102,241,0.25)" stroke="var(--accent-purple)" stroke-width="2"/>
        <text x="${n.x}" y="${n.y}" text-anchor="middle" dominant-baseline="central" fill="white" font-size="12" font-weight="bold">${n.val}</text>
      `).join('')}
    `;
  }

  resetBST() { this.loadActivity('build-bst'); }

  // Activity 3: Trace Algorithm
  renderTraceAlgo() {
    const challenges = [
      {
        q: 'An algorithm starts at the end, compares adjacent pairs, and "bubbles up" the largest element. What is it?',
        options: ['Quick Sort', 'Bubble Sort', 'Selection Sort', 'Merge Sort'],
        correct: 1
      },
      {
        q: 'Which algorithm uses a "pivot" element to partition an array into smaller and larger elements?',
        options: ['Bubble Sort', 'Merge Sort', 'Quick Sort', 'Insertion Sort'],
        correct: 2
      },
      {
        q: 'Given sorted array [1,3,5,7,9,11,13], how many steps does binary search need to find 11?',
        options: ['7 (linear)', '3', '2', '4'],
        correct: 1
      },
      {
        q: 'Which traversal visits: Left subtree → Root → Right subtree?',
        options: ['Preorder', 'Postorder', 'Level-order', 'Inorder'],
        correct: 3
      }
    ];

    this.traceQ = Math.floor(Math.random() * challenges.length);
    const challenge = challenges[this.traceQ];
    this.traceCorrect = challenge.correct;

    return `
      <h3>🔍 Algorithm Trace Challenge</h3>
      <p class="pg-instruction">Test your understanding by identifying algorithms from their descriptions:</p>
      <div style="background:rgba(99,102,241,0.08);border:1px solid rgba(99,102,241,0.2);border-radius:var(--radius-lg);padding:24px;margin-bottom:24px">
        <p style="font-size:1.05rem;font-weight:600;line-height:1.5;margin-bottom:24px">${challenge.q}</p>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${challenge.options.map((opt, i) => `
            <button class="quiz-option" id="trace-opt-${i}" onclick="window._playInst.checkTrace(${i}, ${challenge.correct})">
              <div class="quiz-option-key">${String.fromCharCode(65+i)}</div>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>
      </div>
      <button class="btn-secondary" onclick="window._playInst.loadActivity('trace-algo')">🔄 New Challenge</button>
      <div class="pg-feedback" id="pg-feedback"></div>
    `;
  }

  checkTrace(selected, correct) {
    const opts = document.querySelectorAll('[id^="trace-opt-"]');
    opts.forEach((el, i) => {
      el.style.pointerEvents = 'none';
      if (i === correct) el.classList.add('correct');
      else if (i === selected && i !== correct) el.classList.add('wrong');
    });
    if (selected === correct) {
      this.showFeedback('🎉 Correct! Well done! +15 XP', 'correct');
      window._appXP = (window._appXP || 0) + 15;
      updateProgressDisplay();
    } else {
      this.showFeedback('❌ Not quite! The correct answer is highlighted in green. Review the lectures to reinforce your understanding.', 'wrong');
    }
  }

  showFeedback(msg, type) {
    const fb = document.getElementById('pg-feedback');
    if (fb) {
      fb.className = `pg-feedback show ${type}`;
      fb.innerHTML = msg;
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}
