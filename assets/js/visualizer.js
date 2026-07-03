// ============================================================
// MODULE 1: DS VISUALIZER
// ============================================================

class DSVisualizer {
  constructor(container) {
    this.container = container;
    this.currentDS = 'array';
    this.data = [64, 34, 25, 12, 22, 11, 90, 47];
    this.stackData = [];
    this.queueData = [];
    this.llData = [10, 20, 30, 40, 50];
    this.isAnimating = false;
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <div class="viz-layout">
        <div class="viz-sidebar">
          <h3>Data Structures</h3>
          ${[
            { id: 'array', icon: '📊', label: 'Array' },
            { id: 'stack', icon: '📚', label: 'Stack' },
            { id: 'queue', icon: '🚶', label: 'Queue' },
            { id: 'linked-list', icon: '🔗', label: 'Linked List' },
            { id: 'binary-tree', icon: '🌳', label: 'Binary Tree' },
            { id: 'graph', icon: '🕸️', label: 'Graph' }
          ].map(ds => `
            <button class="ds-btn ${ds.id === this.currentDS ? 'active' : ''}" onclick="window._vizInst.switchDS('${ds.id}')">
              <span>${ds.icon}</span>${ds.label}
            </button>
          `).join('')}
        </div>
        <div class="viz-main">
          <div id="viz-canvas" class="viz-canvas"></div>
          <div id="viz-controls" class="viz-controls"></div>
          <div id="viz-info" class="viz-info"></div>
        </div>
      </div>
    `;
    window._vizInst = this;
    this.renderCurrentDS();
  }

  switchDS(ds) {
    this.currentDS = ds;
    this.isAnimating = false;
    this.render();
  }

  renderCurrentDS() {
    const canvas = document.getElementById('viz-canvas');
    const controls = document.getElementById('viz-controls');
    const info = document.getElementById('viz-info');

    switch (this.currentDS) {
      case 'array': this.renderArray(canvas, controls, info); break;
      case 'stack': this.renderStack(canvas, controls, info); break;
      case 'queue': this.renderQueue(canvas, controls, info); break;
      case 'linked-list': this.renderLinkedList(canvas, controls, info); break;
      case 'binary-tree': this.renderBinaryTree(canvas, controls, info); break;
      case 'graph': this.renderGraph(canvas, controls, info); break;
    }
  }

  // ---- ARRAY ----
  renderArray(canvas, controls, info) {
    this.updateArrayCanvas(canvas);
    controls.innerHTML = `
      <input class="viz-input" id="arr-input" type="number" placeholder="Value" style="width:100px">
      <input class="viz-input" id="arr-idx" type="number" placeholder="Index" style="width:100px">
      <button class="btn-primary btn-sm" onclick="window._vizInst.arrayInsert()">Insert</button>
      <button class="btn-primary btn-sm" onclick="window._vizInst.arrayDelete()">Delete</button>
      <button class="btn-primary btn-sm" onclick="window._vizInst.arraySearch()">Search</button>
      <button class="btn-secondary" onclick="window._vizInst.arrayReset()">Reset</button>
      <button class="btn-outline" onclick="window._vizInst.arrayShuffle()">Shuffle</button>
    `;
    info.innerHTML = `<strong>Array</strong> — Contiguous memory allocation. Index-based O(1) access. Insert/delete at middle: O(n).
      <br>Current size: <code>${this.data.length}</code> elements. Try inserting, deleting, or searching for a value!`;
  }

  updateArrayCanvas(canvas) {
    canvas = canvas || document.getElementById('viz-canvas');
    if (!canvas) return;
    const maxVal = Math.max(...this.data, 1);
    canvas.innerHTML = `
      <div class="array-viz" id="array-bars">
        ${this.data.map((val, i) => `
          <div class="array-bar ${this.highlightIdx === i ? 'active' : ''}" 
               id="bar-${i}"
               style="height: ${Math.max(20, (val / maxVal) * 250)}px; --delay: ${i * 0.1}s"
               title="${val}">
            <span class="array-bar-val">${val}</span>
            <span class="array-bar-label">[${i}]</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  arrayInsert() {
    const val = parseInt(document.getElementById('arr-input')?.value);
    const idx = parseInt(document.getElementById('arr-idx')?.value);
    if (isNaN(val)) { this.showToast('Enter a value!'); return; }
    const pos = isNaN(idx) ? this.data.length : Math.min(Math.max(0, idx), this.data.length);
    this.data.splice(pos, 0, val);
    this.highlightIdx = pos;
    this.updateArrayCanvas();
    setTimeout(() => { this.highlightIdx = null; this.updateArrayCanvas(); }, 1200);
    document.getElementById('viz-info').innerHTML = `✅ Inserted <code>${val}</code> at index <code>${pos}</code>. Shifted ${this.data.length - pos - 1} elements right → O(n).`;
  }

  arrayDelete() {
    const idx = parseInt(document.getElementById('arr-idx')?.value);
    if (isNaN(idx) || idx < 0 || idx >= this.data.length) { this.showToast('Invalid index!'); return; }
    const removed = this.data.splice(idx, 1)[0];
    this.updateArrayCanvas();
    document.getElementById('viz-info').innerHTML = `🗑️ Deleted <code>${removed}</code> from index <code>${idx}</code>. Shifted elements left → O(n).`;
  }

  arraySearch() {
    const val = parseInt(document.getElementById('arr-input')?.value);
    if (isNaN(val)) { this.showToast('Enter a search value!'); return; }
    let delay = 0;
    const bars = document.querySelectorAll('.array-bar');
    let found = false;
    this.data.forEach((v, i) => {
      setTimeout(() => {
        bars.forEach(b => b.classList.remove('highlight', 'active'));
        bars[i]?.classList.add('highlight');
        if (v === val) {
          bars[i]?.classList.add('active');
          found = true;
          document.getElementById('viz-info').innerHTML = `🔍 Found <code>${val}</code> at index <code>${i}</code>! Linear search: O(n), checked ${i+1} element(s).`;
        }
      }, delay);
      delay += 300;
    });
    if (!found) {
      setTimeout(() => {
        bars.forEach(b => b.classList.remove('highlight', 'active'));
        document.getElementById('viz-info').innerHTML = `❌ Value <code>${val}</code> not found. Scanned all ${this.data.length} elements → O(n).`;
      }, delay);
    }
  }

  arrayReset() { this.data = [64, 34, 25, 12, 22, 11, 90, 47]; this.updateArrayCanvas(); }
  arrayShuffle() {
    this.data = this.data.map(v => Math.floor(Math.random() * 90) + 10);
    this.updateArrayCanvas();
  }

  // ---- STACK ----
  renderStack(canvas, controls, info) {
    this.updateStackCanvas(canvas);
    controls.innerHTML = `
      <input class="viz-input" id="stack-input" type="number" placeholder="Value">
      <button class="btn-primary btn-sm" onclick="window._vizInst.stackPush()">Push</button>
      <button class="btn-danger" onclick="window._vizInst.stackPop()">Pop</button>
      <button class="btn-outline" onclick="window._vizInst.stackPeek()">Peek</button>
      <button class="btn-secondary" onclick="window._vizInst.stackClear()">Clear</button>
    `;
    info.innerHTML = `<strong>Stack</strong> — LIFO: Last In, First Out. Push/Pop from top: O(1). Applications: function calls, undo/redo, expression parsing.
      <br>Size: <code>${this.stackData.length}</code>. Top: <code>${this.stackData.length ? this.stackData[this.stackData.length - 1] : 'empty'}</code>`;
  }

  updateStackCanvas(canvas) {
    canvas = canvas || document.getElementById('viz-canvas');
    if (!canvas) return;
    canvas.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;padding:20px;gap:8px;min-height:340px;justify-content:flex-end;position:relative;">
        ${this.stackData.length === 0 ? '<p style="color:var(--text-muted);position:absolute;top:50%;transform:translateY(-50%)">Stack is empty. Push some values!</p>' : ''}
        ${[...this.stackData].reverse().map((val, i) => `
          <div class="stack-item ${i === 0 ? 'top' : ''}" style="width:200px;text-align:center;">
            ${val}
          </div>
        `).join('')}
        <div class="stack-base" style="width:200px;margin-top:4px;"></div>
        <div style="font-size:0.7rem;color:var(--text-muted);margin-top:4px;text-align:center;">BOTTOM</div>
      </div>
    `;
  }

  stackPush() {
    const val = parseInt(document.getElementById('stack-input')?.value);
    if (isNaN(val)) { this.showToast('Enter a value!'); return; }
    if (this.stackData.length >= 8) { this.showToast('Stack is full (max 8)!'); return; }
    this.stackData.push(val);
    this.updateStackCanvas();
    this.updateStackInfo();
    document.getElementById('stack-input').value = '';
  }

  stackPop() {
    if (!this.stackData.length) { this.showToast('Stack underflow!'); return; }
    const val = this.stackData.pop();
    this.updateStackCanvas();
    this.updateStackInfo();
    document.getElementById('viz-info').innerHTML = `📤 Popped <code>${val}</code> from top. O(1) operation. Stack size: <code>${this.stackData.length}</code>`;
  }

  stackPeek() {
    if (!this.stackData.length) { this.showToast('Stack is empty!'); return; }
    const top = this.stackData[this.stackData.length - 1];
    document.getElementById('viz-info').innerHTML = `👁️ Peek: top element is <code>${top}</code>. O(1) — no removal. Stack unchanged.`;
  }

  stackClear() { this.stackData = []; this.updateStackCanvas(); this.updateStackInfo(); }
  updateStackInfo() {
    const info = document.getElementById('viz-info');
    if (info) info.innerHTML = `<strong>Stack</strong> — LIFO. Size: <code>${this.stackData.length}</code>. Top: <code>${this.stackData.length ? this.stackData[this.stackData.length - 1] : 'empty'}</code>`;
  }

  // ---- QUEUE ----
  renderQueue(canvas, controls, info) {
    this.updateQueueCanvas(canvas);
    controls.innerHTML = `
      <input class="viz-input" id="queue-input" type="number" placeholder="Value">
      <button class="btn-primary btn-sm" onclick="window._vizInst.queueEnqueue()">Enqueue</button>
      <button class="btn-danger" onclick="window._vizInst.queueDequeue()">Dequeue</button>
      <button class="btn-outline" onclick="window._vizInst.queueFront()">Front</button>
      <button class="btn-secondary" onclick="window._vizInst.queueClear()">Clear</button>
    `;
    info.innerHTML = `<strong>Queue</strong> — FIFO: First In, First Out. Enqueue at rear, Dequeue from front: O(1). Used in BFS, scheduling.
      <br>Size: <code>${this.queueData.length}</code>. Front: <code>${this.queueData.length ? this.queueData[0] : 'empty'}</code>`;
  }

  updateQueueCanvas(canvas) {
    canvas = canvas || document.getElementById('viz-canvas');
    if (!canvas) return;
    if (!this.queueData.length) {
      canvas.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted)">Queue is empty. Enqueue some values!</div>`;
      return;
    }
    canvas.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;padding:30px;gap:16px;">
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;justify-content:center;">
          <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
            <span style="font-size:0.65rem;color:var(--accent-cyan);font-weight:700;">FRONT</span>
            <span style="font-size:1.2rem;">→</span>
          </div>
          ${this.queueData.map((val, i) => `
            <div class="queue-item ${i === 0 ? 'front' : ''}">
              ${val}
            </div>
            ${i < this.queueData.length - 1 ? '<span class="queue-arrow">→</span>' : ''}
          `).join('')}
          <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
            <span style="font-size:0.65rem;color:var(--accent-pink);font-weight:700;">REAR</span>
            <span style="font-size:1.2rem;">→</span>
          </div>
        </div>
      </div>
    `;
  }

  queueEnqueue() {
    const val = parseInt(document.getElementById('queue-input')?.value);
    if (isNaN(val)) { this.showToast('Enter a value!'); return; }
    if (this.queueData.length >= 8) { this.showToast('Queue is full!'); return; }
    this.queueData.push(val);
    this.updateQueueCanvas();
    document.getElementById('queue-input').value = '';
    document.getElementById('viz-info').innerHTML = `✅ Enqueued <code>${val}</code> at rear. O(1). Size: <code>${this.queueData.length}</code>`;
  }

  queueDequeue() {
    if (!this.queueData.length) { this.showToast('Queue is empty!'); return; }
    const val = this.queueData.shift();
    this.updateQueueCanvas();
    document.getElementById('viz-info').innerHTML = `📤 Dequeued <code>${val}</code> from front. O(1). Size: <code>${this.queueData.length}</code>`;
  }

  queueFront() {
    if (!this.queueData.length) { this.showToast('Queue is empty!'); return; }
    document.getElementById('viz-info').innerHTML = `👁️ Front element: <code>${this.queueData[0]}</code>. O(1) peek, no removal.`;
  }
  queueClear() { this.queueData = []; this.updateQueueCanvas(); }

  // ---- LINKED LIST ----
  renderLinkedList(canvas, controls, info) {
    this.updateLLCanvas(canvas);
    controls.innerHTML = `
      <input class="viz-input" id="ll-input" type="number" placeholder="Value">
      <button class="btn-primary btn-sm" onclick="window._vizInst.llInsertFront()">Insert Front</button>
      <button class="btn-primary btn-sm" onclick="window._vizInst.llInsertEnd()">Insert End</button>
      <button class="btn-danger" onclick="window._vizInst.llDelete()">Delete</button>
      <button class="btn-secondary" onclick="window._vizInst.llReset()">Reset</button>
    `;
    info.innerHTML = `<strong>Linked List</strong> — Dynamic size. Insert at head: O(1). Insert at tail: O(n). Access by index: O(n). Each node stores data + pointer to next node.`;
  }

  updateLLCanvas(canvas) {
    canvas = canvas || document.getElementById('viz-canvas');
    if (!canvas) return;
    if (!this.llData.length) {
      canvas.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted)">List is empty!</div>`;
      return;
    }
    canvas.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;padding:20px;flex-wrap:wrap;gap:0;min-height:180px;">
        ${this.llData.map((val, i) => `
          <div style="display:flex;align-items:center;gap:0;">
            <div class="ll-box ${i === 0 ? 'head' : ''} ${i === this.llData.length - 1 ? 'tail' : ''}">
              <span class="ll-box-label">${i === 0 ? 'HEAD' : i === this.llData.length-1 ? 'TAIL' : `node[${i}]`}</span>
              ${val}
            </div>
            ${i < this.llData.length - 1 ? '<div class="ll-ptr">→</div>' : '<div class="ll-ptr" style="color:var(--accent-pink)">→ NULL</div>'}
          </div>
        `).join('')}
      </div>
    `;
  }

  llInsertFront() {
    const val = parseInt(document.getElementById('ll-input')?.value);
    if (isNaN(val)) { this.showToast('Enter a value!'); return; }
    this.llData.unshift(val);
    this.updateLLCanvas();
    document.getElementById('viz-info').innerHTML = `✅ Inserted <code>${val}</code> at HEAD. O(1) — just update head pointer.`;
  }

  llInsertEnd() {
    const val = parseInt(document.getElementById('ll-input')?.value);
    if (isNaN(val)) { this.showToast('Enter a value!'); return; }
    this.llData.push(val);
    this.updateLLCanvas();
    document.getElementById('viz-info').innerHTML = `✅ Inserted <code>${val}</code> at TAIL. O(n) — must traverse to end.`;
  }

  llDelete() {
    const val = parseInt(document.getElementById('ll-input')?.value);
    if (isNaN(val)) { this.showToast('Enter a value to delete!'); return; }
    const idx = this.llData.indexOf(val);
    if (idx === -1) { this.showToast(`${val} not found!`); return; }
    this.llData.splice(idx, 1);
    this.updateLLCanvas();
    document.getElementById('viz-info').innerHTML = `🗑️ Deleted <code>${val}</code>. O(n) to find, O(1) to unlink the node.`;
  }

  llReset() { this.llData = [10, 20, 30, 40, 50]; this.updateLLCanvas(); }

  // ---- BINARY TREE ----
  renderBinaryTree(canvas, controls, info) {
    this.bstData = this.bstData || [50, 30, 70, 20, 40, 60, 80];
    this.updateBSTCanvas(canvas);
    controls.innerHTML = `
      <input class="viz-input" id="bst-input" type="number" placeholder="Value">
      <button class="btn-primary btn-sm" onclick="window._vizInst.bstInsert()">Insert</button>
      <button class="btn-outline" onclick="window._vizInst.bstSearch()">Search</button>
      <button class="btn-secondary" onclick="window._vizInst.bstInorder()">Inorder</button>
      <button class="btn-secondary" onclick="window._vizInst.bstReset()">Reset</button>
    `;
    info.innerHTML = `<strong>Binary Search Tree</strong> — Left &lt; Parent &lt; Right. Search/Insert: O(log n) avg, O(n) worst. Inorder traversal gives sorted output.`;
  }

  buildTreeLayout(values) {
    const nodes = {};
    const insertNode = (val, nodeMap) => {
      if (!nodeMap.root) { nodeMap.root = { val, left: null, right: null }; return; }
      let curr = nodeMap.root;
      while (true) {
        if (val < curr.val) {
          if (!curr.left) { curr.left = { val, left: null, right: null }; return; }
          curr = curr.left;
        } else {
          if (!curr.right) { curr.right = { val, left: null, right: null }; return; }
          curr = curr.right;
        }
      }
    };
    const nodeMap = {};
    values.forEach(v => insertNode(v, nodeMap));
    return nodeMap.root;
  }

  assignPositions(node, depth = 0, left = 0, right = 1, positions = []) {
    if (!node) return positions;
    const x = (left + right) / 2;
    const y = depth;
    positions.push({ val: node.val, x, y });
    if (node.left) {
      positions.push({ edge: true, x1: x, y1: y, x2: (left + x) / 2, y2: depth + 1 });
      this.assignPositions(node.left, depth + 1, left, x, positions);
    }
    if (node.right) {
      positions.push({ edge: true, x1: x, y1: y, x2: (x + right) / 2, y2: depth + 1 });
      this.assignPositions(node.right, depth + 1, x, right, positions);
    }
    return positions;
  }

  updateBSTCanvas(canvas) {
    canvas = canvas || document.getElementById('viz-canvas');
    if (!canvas) return;
    const root = this.buildTreeLayout(this.bstData || [50, 30, 70, 20, 40, 60, 80]);
    const positions = this.assignPositions(root);
    const W = 600, H = 320, pad = 40;
    const maxDepth = Math.max(...positions.filter(p => !p.edge).map(p => p.y));
    const sx = (x) => pad + x * (W - pad * 2);
    const sy = (y) => 40 + y * (maxDepth > 0 ? (H - 80) / maxDepth : 1);

    canvas.innerHTML = `<svg class="tree-viz-svg" viewBox="0 0 ${W} ${H}">
      ${positions.filter(p => p.edge).map(e => `
        <line class="tree-edge" x1="${sx(e.x1)}" y1="${sy(e.y1)}" x2="${sx(e.x2)}" y2="${sy(e.y2)}"/>
      `).join('')}
      ${positions.filter(p => !p.edge).map(n => `
        <circle class="tree-node-circle ${this.bstHighlight === n.val ? 'highlight' : ''}" 
          cx="${sx(n.x)}" cy="${sy(n.y)}" r="22"/>
        <text class="tree-node-text" x="${sx(n.x)}" y="${sy(n.y)}">${n.val}</text>
      `).join('')}
    </svg>`;
  }

  bstInsert() {
    const val = parseInt(document.getElementById('bst-input')?.value);
    if (isNaN(val)) { this.showToast('Enter a value!'); return; }
    if (!this.bstData.includes(val)) this.bstData.push(val);
    this.updateBSTCanvas();
    document.getElementById('viz-info').innerHTML = `✅ Inserted <code>${val}</code> into BST. BST property maintained: left < parent < right.`;
  }

  bstSearch() {
    const val = parseInt(document.getElementById('bst-input')?.value);
    if (isNaN(val)) { this.showToast('Enter a value!'); return; }
    this.bstHighlight = val;
    this.updateBSTCanvas();
    const found = this.bstData.includes(val);
    document.getElementById('viz-info').innerHTML = found
      ? `🔍 Found <code>${val}</code> in BST! O(log n) average — compared with root and went ${val < this.bstData[0] ? 'left' : 'right'}.`
      : `❌ <code>${val}</code> not found in BST.`;
    setTimeout(() => { this.bstHighlight = null; this.updateBSTCanvas(); }, 2000);
  }

  bstInorder() {
    const inorder = (vals) => {
      const root = this.buildTreeLayout(vals);
      const result = [];
      const traverse = (node) => {
        if (!node) return;
        traverse(node.left);
        result.push(node.val);
        traverse(node.right);
      };
      traverse(root);
      return result;
    };
    const sorted = inorder(this.bstData);
    document.getElementById('viz-info').innerHTML = `📋 Inorder traversal (Left→Root→Right): <code>[${sorted.join(', ')}]</code> — This gives sorted order! ✨`;
  }

  bstReset() { this.bstData = [50, 30, 70, 20, 40, 60, 80]; this.bstHighlight = null; this.updateBSTCanvas(); }

  // ---- GRAPH ----
  renderGraph(canvas, controls, info) {
    this.graphNodes = this.graphNodes || [
      { id: 'A', x: 0.2, y: 0.2 }, { id: 'B', x: 0.5, y: 0.15 }, { id: 'C', x: 0.8, y: 0.25 },
      { id: 'D', x: 0.15, y: 0.6 }, { id: 'E', x: 0.45, y: 0.55 }, { id: 'F', x: 0.75, y: 0.65 }
    ];
    this.graphEdges = this.graphEdges || [
      ['A','B'], ['A','D'], ['B','C'], ['B','E'], ['C','F'], ['D','E'], ['E','F']
    ];
    this.graphVisited = new Set();
    this.updateGraphCanvas(canvas);
    controls.innerHTML = `
      <button class="btn-primary btn-sm" onclick="window._vizInst.graphBFS('A')">BFS from A</button>
      <button class="btn-primary btn-sm" onclick="window._vizInst.graphDFS('A')">DFS from A</button>
      <button class="btn-secondary" onclick="window._vizInst.graphReset()">Reset</button>
    `;
    info.innerHTML = `<strong>Graph</strong> — 6 vertices, 7 edges. Adjacency list representation. Click BFS or DFS to animate traversal starting from node A.`;
  }

  updateGraphCanvas(canvas) {
    canvas = canvas || document.getElementById('viz-canvas');
    if (!canvas) return;
    const W = 580, H = 340;
    const sx = (x) => x * W;
    const sy = (y) => y * H;
    const r = 24;

    canvas.innerHTML = `<svg class="graph-viz-svg" viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">
      ${this.graphEdges.map(([a, b]) => {
        const na = this.graphNodes.find(n => n.id === a);
        const nb = this.graphNodes.find(n => n.id === b);
        const traversed = (this.graphVisited.has(a) && this.graphVisited.has(b));
        return `<line class="graph-edge ${traversed ? 'traversed' : ''}" 
          x1="${sx(na.x)}" y1="${sy(na.y)}" x2="${sx(nb.x)}" y2="${sy(nb.y)}"/>`;
      }).join('')}
      ${this.graphNodes.map(n => `
        <circle class="graph-node ${this.graphVisited.has(n.id) ? 'visited' : ''} ${this.graphCurrent === n.id ? 'current' : ''}" 
          cx="${sx(n.x)}" cy="${sy(n.y)}" r="${r}"/>
        <text class="graph-node-text" x="${sx(n.x)}" y="${sy(n.y)}">${n.id}</text>
      `).join('')}
    </svg>`;
  }

  async graphBFS(start) {
    this.graphReset();
    const adj = {};
    this.graphNodes.forEach(n => adj[n.id] = []);
    this.graphEdges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    const queue = [start], order = [];
    this.graphVisited.add(start);
    while (queue.length) {
      const curr = queue.shift();
      order.push(curr);
      this.graphCurrent = curr;
      this.updateGraphCanvas();
      await this.sleep(700);
      this.graphVisited.add(curr);
      for (const nb of adj[curr]) {
        if (!this.graphVisited.has(nb)) {
          this.graphVisited.add(nb);
          queue.push(nb);
        }
      }
      this.updateGraphCanvas();
    }
    this.graphCurrent = null;
    this.updateGraphCanvas();
    document.getElementById('viz-info').innerHTML = `🔍 BFS order: <code>${order.join(' → ')}</code>. Explores level by level using a Queue. Time: O(V+E).`;
  }

  async graphDFS(start) {
    this.graphReset();
    const adj = {};
    this.graphNodes.forEach(n => adj[n.id] = []);
    this.graphEdges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    const order = [];
    const dfs = async (v) => {
      this.graphVisited.add(v);
      order.push(v);
      this.graphCurrent = v;
      this.updateGraphCanvas();
      await this.sleep(700);
      for (const nb of adj[v]) {
        if (!this.graphVisited.has(nb)) await dfs(nb);
      }
    };
    await dfs(start);
    this.graphCurrent = null;
    this.updateGraphCanvas();
    document.getElementById('viz-info').innerHTML = `🔍 DFS order: <code>${order.join(' → ')}</code>. Goes as deep as possible using a Stack/Recursion. Time: O(V+E).`;
  }

  graphReset() {
    this.graphVisited = new Set();
    this.graphCurrent = null;
    this.updateGraphCanvas();
    document.getElementById('viz-info').innerHTML = `<strong>Graph</strong> — Ready. Click BFS or DFS to animate traversal from node A.`;
  }

  sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
  showToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = 'position:fixed;top:80px;right:32px;background:rgba(99,102,241,0.9);color:white;padding:10px 20px;border-radius:12px;z-index:9999;font-weight:600;font-size:0.85rem;animation:fadeIn 0.3s ease;backdrop-filter:blur(10px)';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
  }
}
