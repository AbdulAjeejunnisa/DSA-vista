// ============================================================
// DSA LEARNING APP — DATA DEFINITIONS
// ============================================================

const DSA_TOPICS = [
  {
    id: 'arrays',
    name: 'Arrays',
    icon: '📊',
    sub: 'insert · search · sort',
    difficulty: 'beginner',
    duration: '15 min',
    lecture: {
      intro: `An <strong>Array</strong> is the most fundamental data structure in computer science. 
        It stores elements in contiguous memory locations, allowing O(1) random access by index.`,
      sections: [
        {
          title: 'What is an Array?',
          content: `Arrays store a fixed-size sequential collection of elements of the same type. 
            Think of it as a row of numbered boxes — each box holds a value, and each has an index (position number) starting from 0.
            <br><br>
            In memory, array elements are stored side by side, making it extremely cache-friendly and fast for reads.`
        },
        {
          title: 'Core Operations',
          content: `<ul>
            <li><strong>Access:</strong> arr[i] — O(1) constant time</li>
            <li><strong>Search (linear):</strong> Scan each element — O(n)</li>
            <li><strong>Search (binary):</strong> Requires sorted array — O(log n)</li>
            <li><strong>Insert at end:</strong> O(1) amortized</li>
            <li><strong>Insert at middle:</strong> Shift elements right — O(n)</li>
            <li><strong>Delete:</strong> Shift elements left — O(n)</li>
          </ul>`
        },
        {
          title: 'Memory Layout',
          content: `If an array starts at address 1000 and holds integers (4 bytes each):
            <br><br>
            <code>arr[0]</code> → address 1000<br>
            <code>arr[1]</code> → address 1004<br>
            <code>arr[i]</code> → address 1000 + (i × 4)
            <br><br>
            This is why random access is O(1) — we can compute the address directly!`
        },
        {
          title: 'Code Example',
          code: `// JavaScript Array Operations
const arr = [64, 34, 25, 12, 22, 11, 90];

// Access: O(1)
console.log(arr[3]); // 12

// Linear Search: O(n)
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// Binary Search (sorted array): O(log n)
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`
        }
      ],
      timeComplexity: 'O(1) access, O(n) search',
      spaceComplexity: 'O(n)',
      keyPoints: [
        'Fixed or dynamic size depending on language',
        'O(1) random access by index',
        'Cache-friendly due to contiguous memory',
        'Expensive insertion/deletion in middle',
        'Foundation for many other data structures'
      ]
    }
  },
  {
    id: 'linked-list',
    name: 'Linked List',
    icon: '🔗',
    sub: 'singly · doubly · circular',
    difficulty: 'beginner',
    duration: '18 min',
    lecture: {
      intro: `A <strong>Linked List</strong> is a linear data structure where elements (nodes) are connected via pointers.
        Unlike arrays, nodes are not stored contiguously — each node holds data and a reference to the next node.`,
      sections: [
        {
          title: 'Node Structure',
          content: `Each node in a linked list contains two parts:
            <ul>
              <li><strong>Data:</strong> The actual value stored</li>
              <li><strong>Next pointer:</strong> Reference to the next node (or NULL for the tail)</li>
            </ul>
            The list is accessed via a <code>head</code> pointer pointing to the first node.`
        },
        {
          title: 'Types of Linked Lists',
          content: `<ul>
            <li><strong>Singly Linked List:</strong> Each node points to next only → traversal is one-directional</li>
            <li><strong>Doubly Linked List:</strong> Each node has both next and prev pointers → O(1) deletion with reference</li>
            <li><strong>Circular Linked List:</strong> Tail's next points back to head — useful for round-robin scheduling</li>
          </ul>`
        },
        {
          title: 'Operations',
          content: `<ul>
            <li><strong>Insert at head:</strong> O(1)</li>
            <li><strong>Insert at tail:</strong> O(n) singly, O(1) doubly with tail pointer</li>
            <li><strong>Delete by value:</strong> O(n) search + O(1) delete</li>
            <li><strong>Access by index:</strong> O(n) — must traverse</li>
            <li><strong>Search:</strong> O(n)</li>
          </ul>`
        },
        {
          title: 'Code Example',
          code: `class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() { this.head = null; }

  // Insert at beginning: O(1)
  insertFront(data) {
    const node = new Node(data);
    node.next = this.head;
    this.head = node;
  }

  // Delete by value: O(n)
  delete(data) {
    if (!this.head) return;
    if (this.head.data === data) {
      this.head = this.head.next;
      return;
    }
    let curr = this.head;
    while (curr.next && curr.next.data !== data)
      curr = curr.next;
    if (curr.next) curr.next = curr.next.next;
  }
}`
        }
      ],
      timeComplexity: 'O(n) access, O(1) insert at head',
      spaceComplexity: 'O(n)',
      keyPoints: [
        'Dynamic size — no pre-allocation needed',
        'O(1) insertion/deletion at known position',
        'No random access — must traverse from head',
        'Extra memory for pointers per node',
        'Used in stacks, queues, hash chaining'
      ]
    }
  },
  {
    id: 'stack',
    name: 'Stack',
    icon: '📚',
    sub: 'push · pop · LIFO',
    difficulty: 'beginner',
    duration: '12 min',
    lecture: {
      intro: `A <strong>Stack</strong> is a Last-In First-Out (LIFO) data structure. 
        Think of a stack of plates — you always add and remove from the top.`,
      sections: [
        {
          title: 'LIFO Principle',
          content: `The last element pushed onto the stack is the first to be popped. 
            This simple property makes stacks incredibly useful for:
            <ul>
              <li>Function call management (call stack)</li>
              <li>Undo/redo operations</li>
              <li>Expression evaluation (parentheses matching)</li>
              <li>DFS graph traversal</li>
              <li>Backtracking algorithms</li>
            </ul>`
        },
        {
          title: 'Core Operations',
          content: `<ul>
            <li><strong>push(x):</strong> Add x to the top — O(1)</li>
            <li><strong>pop():</strong> Remove and return top — O(1)</li>
            <li><strong>peek()/top():</strong> View top without removing — O(1)</li>
            <li><strong>isEmpty():</strong> Check if empty — O(1)</li>
            <li><strong>size():</strong> Number of elements — O(1)</li>
          </ul>`
        },
        {
          title: 'Code Example',
          code: `class Stack {
  constructor() { this.items = []; }

  push(x) { this.items.push(x); }

  pop() {
    if (this.isEmpty()) throw new Error('Stack underflow');
    return this.items.pop();
  }

  peek() { return this.items[this.items.length - 1]; }

  isEmpty() { return this.items.length === 0; }

  size() { return this.items.length; }
}

// Real use case: Balanced parentheses check
function isBalanced(s) {
  const stack = new Stack();
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (stack.isEmpty() || stack.pop() !== pairs[ch])
      return false;
  }
  return stack.isEmpty();
}`
        }
      ],
      timeComplexity: 'O(1) push/pop/peek',
      spaceComplexity: 'O(n)',
      keyPoints: [
        'LIFO — Last In, First Out',
        'All operations are O(1)',
        'Used in call stacks, expression parsing',
        'Can be implemented with array or linked list',
        'Recursion is essentially using the call stack'
      ]
    }
  },
  {
    id: 'queue',
    name: 'Queue',
    icon: '🚶',
    sub: 'enqueue · dequeue · FIFO',
    difficulty: 'beginner',
    duration: '12 min',
    lecture: {
      intro: `A <strong>Queue</strong> is a First-In First-Out (FIFO) data structure.
        Like a real-world queue (line), the first person to join is the first to be served.`,
      sections: [
        {
          title: 'FIFO Principle',
          content: `Elements are added at the rear (enqueue) and removed from the front (dequeue).
            Common use cases:
            <ul>
              <li>BFS graph traversal</li>
              <li>CPU/disk scheduling</li>
              <li>Print spooling</li>
              <li>Keyboard buffer</li>
              <li>Level-order tree traversal</li>
            </ul>`
        },
        {
          title: 'Variants',
          content: `<ul>
            <li><strong>Simple Queue:</strong> FIFO, single-ended</li>
            <li><strong>Circular Queue:</strong> Last position wraps to first — efficient memory use</li>
            <li><strong>Deque (Double-ended):</strong> Insert/delete from both ends</li>
            <li><strong>Priority Queue:</strong> Elements dequeued by priority, not arrival order</li>
          </ul>`
        },
        {
          title: 'Code Example',
          code: `class Queue {
  constructor() { this.items = []; }

  enqueue(x) { this.items.push(x); }

  dequeue() {
    if (this.isEmpty()) throw new Error('Queue underflow');
    return this.items.shift();
  }

  front() { return this.items[0]; }

  isEmpty() { return this.items.length === 0; }

  size() { return this.items.length; }
}

// BFS using Queue
function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = new Queue();
  queue.enqueue(start);
  while (!queue.isEmpty()) {
    const node = queue.dequeue();
    console.log('Visit:', node);
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.enqueue(neighbor);
      }
    }
  }
}`
        }
      ],
      timeComplexity: 'O(1) enqueue, O(1) dequeue (linked list)',
      spaceComplexity: 'O(n)',
      keyPoints: [
        'FIFO — First In, First Out',
        'Enqueue at rear, Dequeue from front',
        'Used in BFS, scheduling, buffers',
        'Array implementation has O(n) dequeue (use linked list)',
        'Priority Queue is a powerful variant'
      ]
    }
  },
  {
    id: 'binary-tree',
    name: 'Binary Tree',
    icon: '🌳',
    sub: 'BST · traversals',
    difficulty: 'intermediate',
    duration: '22 min',
    lecture: {
      intro: `A <strong>Binary Tree</strong> is a hierarchical data structure where each node has at most two children.
        A Binary Search Tree (BST) adds the ordering property: left < root < right.`,
      sections: [
        {
          title: 'Tree Terminology',
          content: `<ul>
            <li><strong>Root:</strong> Topmost node (no parent)</li>
            <li><strong>Leaf:</strong> Node with no children</li>
            <li><strong>Height:</strong> Longest path from root to leaf</li>
            <li><strong>Depth:</strong> Distance from root to a node</li>
            <li><strong>BST Property:</strong> left.val < node.val < right.val</li>
          </ul>`
        },
        {
          title: 'Tree Traversals',
          content: `<ul>
            <li><strong>Inorder (LNR):</strong> Left → Node → Right → gives sorted order in BST</li>
            <li><strong>Preorder (NLR):</strong> Node → Left → Right → used to copy tree</li>
            <li><strong>Postorder (LRN):</strong> Left → Right → Node → used to delete tree</li>
            <li><strong>Level-order (BFS):</strong> Level by level using a queue</li>
          </ul>`
        },
        {
          title: 'Code Example',
          code: `class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() { this.root = null; }

  insert(val) {
    const node = new TreeNode(val);
    if (!this.root) { this.root = node; return; }
    let curr = this.root;
    while (true) {
      if (val < curr.val) {
        if (!curr.left) { curr.left = node; return; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = node; return; }
        curr = curr.right;
      }
    }
  }

  // Inorder traversal: O(n)
  inorder(node = this.root, result = []) {
    if (!node) return result;
    this.inorder(node.left, result);
    result.push(node.val);
    this.inorder(node.right, result);
    return result;
  }
}`
        }
      ],
      timeComplexity: 'O(log n) avg, O(n) worst',
      spaceComplexity: 'O(n)',
      keyPoints: [
        'BST maintains sorted order automatically',
        'Inorder traversal gives sorted sequence',
        'Balanced BST guarantees O(log n) operations',
        'AVL and Red-Black trees are self-balancing',
        'Used in file systems, databases, expression trees'
      ]
    }
  },
  {
    id: 'graphs',
    name: 'Graphs',
    icon: '🕸️',
    sub: 'BFS · DFS · adjacency',
    difficulty: 'advanced',
    duration: '28 min',
    lecture: {
      intro: `A <strong>Graph</strong> is a collection of nodes (vertices) connected by edges.
        Graphs model real-world networks: social networks, road maps, web links, dependency graphs.`,
      sections: [
        {
          title: 'Graph Representations',
          content: `<ul>
            <li><strong>Adjacency Matrix:</strong> 2D array, O(1) edge lookup, O(V²) space</li>
            <li><strong>Adjacency List:</strong> Array of lists, O(V+E) space — preferred for sparse graphs</li>
            <li><strong>Edge List:</strong> List of all edges — simple but slow for adjacency queries</li>
          </ul>`
        },
        {
          title: 'Graph Traversals',
          content: `<ul>
            <li><strong>BFS (Breadth-First Search):</strong> Uses a queue, explores level by level. Best for shortest path in unweighted graphs.</li>
            <li><strong>DFS (Depth-First Search):</strong> Uses a stack/recursion, explores as deep as possible. Used for cycle detection, topological sort, connected components.</li>
          </ul>`
        },
        {
          title: 'Code Example',
          code: `// Graph using Adjacency List
class Graph {
  constructor() { this.adj = new Map(); }

  addVertex(v) { this.adj.set(v, []); }
  addEdge(u, v) {
    this.adj.get(u).push(v);
    this.adj.get(v).push(u); // undirected
  }

  // BFS: O(V + E)
  bfs(start) {
    const visited = new Set([start]);
    const queue = [start], order = [];
    while (queue.length) {
      const v = queue.shift();
      order.push(v);
      for (const neighbor of this.adj.get(v) || []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    return order;
  }

  // DFS: O(V + E)
  dfs(start, visited = new Set(), order = []) {
    visited.add(start);
    order.push(start);
    for (const n of this.adj.get(start) || [])
      if (!visited.has(n)) this.dfs(n, visited, order);
    return order;
  }
}`
        }
      ],
      timeComplexity: 'BFS/DFS: O(V + E)',
      spaceComplexity: 'O(V + E)',
      keyPoints: [
        'Vertices (nodes) connected by edges',
        'Directed vs undirected, weighted vs unweighted',
        'BFS → shortest path, level-order traversal',
        'DFS → cycle detection, topological sort',
        'Used in GPS, social networks, compilers'
      ]
    }
  },
  {
    id: 'sorting',
    name: 'Sorting',
    icon: '🔢',
    sub: 'bubble · merge · quick',
    difficulty: 'intermediate',
    duration: '25 min',
    lecture: {
      intro: `<strong>Sorting</strong> algorithms arrange elements in a specific order (ascending/descending).
        Choosing the right sorting algorithm depends on data size, structure, and memory constraints.`,
      sections: [
        {
          title: 'Bubble Sort — O(n²)',
          content: `Repeatedly compares adjacent elements and swaps if out of order. Simple but slow.
            <br><br>Best for: Nearly sorted arrays (O(n) with early exit). Never use in production for large data.`
        },
        {
          title: 'Merge Sort — O(n log n)',
          content: `Divide and conquer: split into halves, sort each, merge. Stable sort, guaranteed O(n log n).
            <br><br>Best for: Linked lists, external sorting, when stability matters. Uses O(n) extra space.`
        },
        {
          title: 'Quick Sort — O(n log n) avg',
          content: `Picks a pivot, partitions array, recursively sorts partitions. Fastest in practice due to cache efficiency.
            <br><br>Worst case O(n²) with bad pivot (mitigated by random pivot selection).`
        },
        {
          title: 'Code Example',
          code: `// Merge Sort: O(n log n), stable
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}

// Quick Sort: O(n log n) avg
function quickSort(arr, lo = 0, hi = arr.length - 1) {
  if (lo < hi) {
    const pivot = partition(arr, lo, hi);
    quickSort(arr, lo, pivot - 1);
    quickSort(arr, pivot + 1, hi);
  }
  return arr;
}

function partition(arr, lo, hi) {
  let pivot = arr[hi], i = lo - 1;
  for (let j = lo; j < hi; j++)
    if (arr[j] <= pivot) [arr[++i], arr[j]] = [arr[j], arr[i]];
  [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
  return i + 1;
}`
        }
      ],
      timeComplexity: 'Merge: O(n log n), Quick: O(n log n) avg',
      spaceComplexity: 'Merge: O(n), Quick: O(log n)',
      keyPoints: [
        'Bubble/Selection/Insertion: O(n²) — for small arrays only',
        'Merge Sort: stable, guaranteed O(n log n)',
        'Quick Sort: fastest in practice, not stable',
        'Heap Sort: O(n log n) in-place but not stable',
        'Counting/Radix Sort: O(n) for integers in range'
      ]
    }
  },
  {
    id: 'searching',
    name: 'Searching',
    icon: '🔍',
    sub: 'linear · binary',
    difficulty: 'beginner',
    duration: '10 min',
    lecture: {
      intro: `<strong>Searching</strong> algorithms find the position of a target element within a data structure.
        Binary search is one of the most elegant algorithms — cutting the search space in half each step.`,
      sections: [
        {
          title: 'Linear Search — O(n)',
          content: `Scan each element from start to finish. Works on any array (sorted or unsorted).
            Best case O(1) if found at start, worst case O(n).`
        },
        {
          title: 'Binary Search — O(log n)',
          content: `Requires a <strong>sorted</strong> array. Compares target to the middle element:
            <ul>
              <li>If equal → found!</li>
              <li>If target < mid → search left half</li>
              <li>If target > mid → search right half</li>
            </ul>
            Each step eliminates half the remaining elements → O(log n).`
        },
        {
          title: 'Code Example',
          code: `// Linear Search: O(n)
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++)
    if (arr[i] === target) return i;
  return -1;
}

// Binary Search (iterative): O(log n)
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1; // not found
}

// Binary Search (recursive)
function binarySearchRec(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) return -1;
  const mid = Math.floor((left + right) / 2);
  if (arr[mid] === target) return mid;
  if (arr[mid] < target) return binarySearchRec(arr, target, mid + 1, right);
  return binarySearchRec(arr, target, left, mid - 1);
}`
        }
      ],
      timeComplexity: 'Linear: O(n), Binary: O(log n)',
      spaceComplexity: 'O(1) iterative, O(log n) recursive',
      keyPoints: [
        'Linear search works on unsorted arrays',
        'Binary search requires sorted input',
        'Binary search is O(log n) — extremely fast',
        'Searching 1 billion sorted items: only ~30 steps',
        'Forms the basis of many advanced algorithms'
      ]
    }
  },
  {
    id: 'recursion',
    name: 'Recursion',
    icon: '🔄',
    sub: 'base · call stack',
    difficulty: 'intermediate',
    duration: '20 min',
    lecture: {
      intro: `<strong>Recursion</strong> is a technique where a function calls itself to solve smaller subproblems.
        Every recursive solution needs a base case (stopping condition) and recursive case.`,
      sections: [
        {
          title: 'The Call Stack',
          content: `Each recursive call is pushed onto the call stack. When base case is reached, 
            calls start resolving in LIFO order.
            <br><br>
            <strong>Stack overflow</strong> occurs when recursion is too deep (no base case or too many calls).`
        },
        {
          title: 'Classic Examples',
          content: `<ul>
            <li><strong>Factorial:</strong> n! = n × (n-1)!</li>
            <li><strong>Fibonacci:</strong> fib(n) = fib(n-1) + fib(n-2)</li>
            <li><strong>Tower of Hanoi:</strong> 2ⁿ-1 moves, elegant recursive solution</li>
            <li><strong>Tree traversals:</strong> Naturally recursive</li>
            <li><strong>Divide & Conquer:</strong> Merge Sort, Quick Sort</li>
          </ul>`
        },
        {
          title: 'Code Example',
          code: `// Factorial: O(n) time, O(n) space (call stack)
function factorial(n) {
  if (n <= 1) return 1;  // base case
  return n * factorial(n - 1);  // recursive case
}

// Fibonacci with memoization: O(n)
function fibonacci(n, memo = {}) {
  if (n <= 1) return n;
  if (memo[n]) return memo[n];
  memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
  return memo[n];
}

// Tower of Hanoi
function hanoi(n, from, to, via) {
  if (n === 1) {
    console.log(\`Move disk 1 from \${from} to \${to}\`);
    return;
  }
  hanoi(n - 1, from, via, to);
  console.log(\`Move disk \${n} from \${from} to \${to}\`);
  hanoi(n - 1, via, to, from);
}`
        }
      ],
      timeComplexity: 'Varies — factorial O(n), naive Fibonacci O(2ⁿ)',
      spaceComplexity: 'O(depth) for call stack',
      keyPoints: [
        'Must have a base case to prevent infinite recursion',
        'Each call uses O(1) stack space → total O(depth)',
        'Memoization converts O(2ⁿ) to O(n)',
        'Tail recursion can be optimized by compilers',
        'Many algorithms are naturally recursive: trees, divide & conquer'
      ]
    }
  }
];

// ===== QUIZ DATA =====
const QUIZ_QUESTIONS = {
  arrays: [
    {
      q: 'What is the time complexity of accessing an element in an array by index?',
      options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
      correct: 2,
      explanation: 'Arrays support O(1) random access because elements are stored in contiguous memory. Given the base address and index, we can compute the exact address instantly.'
    },
    {
      q: 'What is the time complexity of inserting an element at the beginning of an array?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      correct: 2,
      explanation: 'Inserting at the beginning requires shifting all existing elements one position to the right, which is O(n) in the worst case.'
    },
    {
      q: 'Binary search requires the array to be:',
      options: ['Unsorted', 'Sorted', 'Circular', 'Of even length'],
      correct: 1,
      explanation: 'Binary search works by comparing the target with the middle element and eliminating half the search space. This only works correctly on a sorted array.'
    },
    {
      q: 'What is the space complexity of an array of n elements?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      correct: 2,
      explanation: 'An array stores n elements, each taking constant space. Total space is proportional to n, so space complexity is O(n).'
    },
    {
      q: 'Which operation is most expensive on a standard array?',
      options: ['Read element at index', 'Append at end', 'Insert at beginning', 'Check if empty'],
      correct: 2,
      explanation: 'Inserting at the beginning requires shifting all n elements one position right, making it O(n). All other listed operations are O(1).'
    }
  ],
  'linked-list': [
    {
      q: 'What is the time complexity of accessing the k-th element in a singly linked list?',
      options: ['O(1)', 'O(log k)', 'O(k)', 'O(n)'],
      correct: 2,
      explanation: 'In a singly linked list, there\'s no random access. You must start from the head and traverse k nodes to reach the k-th element, taking O(k) time.'
    },
    {
      q: 'Which type of linked list allows traversal in both directions?',
      options: ['Singly Linked List', 'Circular Linked List', 'Doubly Linked List', 'Skip List'],
      correct: 2,
      explanation: 'A Doubly Linked List has both next and prev pointers in each node, allowing traversal in both forward and backward directions.'
    },
    {
      q: 'What is the advantage of a linked list over an array?',
      options: ['O(1) random access', 'Less memory usage', 'Dynamic size and O(1) insertion at head', 'Better cache performance'],
      correct: 2,
      explanation: 'Linked lists can grow and shrink dynamically without reallocation. Insertion at the head (given a reference) is O(1), unlike arrays which need to shift elements.'
    },
    {
      q: 'In a singly linked list, how do you detect a cycle?',
      options: ['Count nodes', "Floyd's cycle detection (fast/slow pointers)", 'Sort the list', 'Use a hash set only'],
      correct: 1,
      explanation: "Floyd's Tortoise and Hare algorithm uses two pointers moving at different speeds. If there's a cycle, the fast pointer will eventually meet the slow pointer."
    }
  ],
  stack: [
    {
      q: 'What does LIFO stand for in the context of stacks?',
      options: ['Linear In First Out', 'Last In First Out', 'Last Index First Order', 'Linear Index For Output'],
      correct: 1,
      explanation: 'LIFO stands for Last In First Out — the most recently added element is the first one to be removed. Like a stack of plates!'
    },
    {
      q: 'Which operation adds an element to the top of a stack?',
      options: ['dequeue', 'enqueue', 'push', 'insert'],
      correct: 2,
      explanation: 'push() adds an element to the top of a stack. pop() removes from the top. These are the two primary stack operations.'
    },
    {
      q: 'What happens when you call pop() on an empty stack?',
      options: ['Returns 0', 'Returns null', 'Stack underflow / throws error', 'Adds a default element'],
      correct: 2,
      explanation: 'Calling pop() on an empty stack causes a stack underflow condition. Proper implementations throw an error or return a special sentinel value.'
    },
    {
      q: 'Which application uses a stack internally?',
      options: ['BFS graph traversal', 'CPU task scheduling', 'Function call management (call stack)', 'Print queue spooling'],
      correct: 2,
      explanation: 'Programming languages use a call stack to manage function calls. Each function call pushes a frame; when a function returns, its frame is popped.'
    },
    {
      q: 'Time complexity of all basic stack operations?',
      options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
      correct: 2,
      explanation: 'push(), pop(), and peek() are all O(1) because they only operate on the top element. The size() operation is also O(1) if we maintain a counter.'
    }
  ],
  queue: [
    {
      q: 'What does FIFO mean?',
      options: ['First In First Out', 'First Index For Output', 'Free Input For Output', 'Fast Index For Ordering'],
      correct: 0,
      explanation: 'FIFO — First In, First Out — means elements are removed in the same order they were inserted. The oldest element is served first.'
    },
    {
      q: 'Which operation removes an element from a queue?',
      options: ['pop()', 'dequeue()', 'delete()', 'extract()'],
      correct: 1,
      explanation: 'dequeue() removes and returns the front element of the queue. enqueue() adds to the rear. These are the primary queue operations.'
    },
    {
      q: 'Queues are best suited for:',
      options: ['DFS traversal', 'BFS traversal', 'Binary search', 'Sorting'],
      correct: 1,
      explanation: 'BFS (Breadth-First Search) uses a queue to process nodes level by level, exploring all neighbors before going deeper.'
    },
    {
      q: 'A circular queue solves which problem of a regular queue?',
      options: ['Slow enqueue', 'Stack overflow', 'Memory waste after many dequeues', 'Slow search'],
      correct: 2,
      explanation: 'In a regular array-based queue, after many dequeue operations, the front pointer moves right and earlier spaces are wasted. Circular queues wrap around to reuse that space.'
    }
  ],
  'binary-tree': [
    {
      q: 'In a BST (Binary Search Tree), where is the smallest element located?',
      options: ['Root', 'Right-most node', 'Left-most node', 'Middle node'],
      correct: 2,
      explanation: 'In a BST, smaller elements are always in the left subtree. The smallest element is found by going left from the root as many times as possible — the leftmost node.'
    },
    {
      q: 'Which traversal of a BST gives elements in sorted order?',
      options: ['Preorder', 'Postorder', 'Inorder', 'Level-order'],
      correct: 2,
      explanation: 'Inorder traversal (Left → Root → Right) of a BST visits nodes in ascending sorted order. This is a key property used to check if a tree is a valid BST.'
    },
    {
      q: 'What is the worst-case time complexity of BST search?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      correct: 2,
      explanation: 'In the worst case, a BST can be completely unbalanced (like a linked list). Searching from root to leaf takes O(n) steps. Balanced BSTs (AVL, Red-Black) guarantee O(log n).'
    },
    {
      q: 'How many children can a binary tree node have at most?',
      options: ['1', '2', '3', 'Unlimited'],
      correct: 1,
      explanation: 'By definition, a binary tree node has at most 2 children: a left child and a right child. "Binary" means base-2.'
    }
  ],
  graphs: [
    {
      q: 'Which data structure does BFS (Breadth-First Search) use?',
      options: ['Stack', 'Queue', 'Priority Queue', 'Array'],
      correct: 1,
      explanation: 'BFS uses a queue to process nodes level by level. Nodes are added to the queue when discovered and processed FIFO, ensuring all neighbors at distance d are visited before distance d+1.'
    },
    {
      q: 'DFS uses which data structure?',
      options: ['Queue', 'Heap', 'Stack (or recursion)', 'Hash Map'],
      correct: 2,
      explanation: 'DFS uses a stack — either explicitly or via the program\'s call stack through recursion. It explores as deep as possible before backtracking.'
    },
    {
      q: 'What is the space complexity of an adjacency list for a graph with V vertices and E edges?',
      options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'],
      correct: 2,
      explanation: 'An adjacency list stores V lists, and across all lists there are 2E entries (each edge appears twice in undirected graphs). Total space is O(V + E).'
    },
    {
      q: 'Which algorithm finds shortest path in an unweighted graph?',
      options: ['DFS', 'BFS', 'Dijkstra', 'Floyd-Warshall'],
      correct: 1,
      explanation: 'BFS finds shortest paths in unweighted graphs because it explores nodes in order of distance from source. The first time BFS reaches a node, it\'s via the shortest path.'
    }
  ],
  sorting: [
    {
      q: 'Which sorting algorithm has the best average-case time complexity?',
      options: ['Bubble Sort', 'Selection Sort', 'Quick Sort', 'Insertion Sort'],
      correct: 2,
      explanation: 'Quick Sort has O(n log n) average time complexity and excellent cache performance, making it the fastest in practice. Merge Sort also has O(n log n) but uses O(n) extra space.'
    },
    {
      q: 'Merge Sort is preferred over Quick Sort when:',
      options: ['Memory is limited', 'We need stable sorting', 'Data is already sorted', 'Array is very small'],
      correct: 1,
      explanation: 'Merge Sort is a stable sorting algorithm — equal elements maintain their relative order. Quick Sort is not stable by default. Merge Sort is also preferred for linked lists and external sorting.'
    },
    {
      q: 'What is the time complexity of Bubble Sort in the worst case?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
      correct: 2,
      explanation: 'Bubble Sort compares adjacent elements and performs up to n-1 swaps per pass, with up to n-1 passes needed. This gives O(n²) in the worst case.'
    },
    {
      q: 'Which algorithm uses the "divide and conquer" approach?',
      options: ['Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Selection Sort'],
      correct: 2,
      explanation: 'Merge Sort divides the array in half, recursively sorts each half, then merges them. This divide and conquer approach gives it O(n log n) time complexity.'
    },
    {
      q: 'Quick Sort\'s worst case O(n²) occurs when:',
      options: ['Array is sorted', 'Array is random', 'Array has duplicates', 'Array is large'],
      correct: 0,
      explanation: 'When the array is already sorted and we always pick the first/last element as pivot, every partition puts 0 elements on one side — resulting in n recursive calls each taking O(n) work.'
    }
  ],
  searching: [
    {
      q: 'What is the time complexity of binary search?',
      options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
      correct: 1,
      explanation: 'Binary search eliminates half the remaining search space at each step. Starting with n elements: n → n/2 → n/4 → ... → 1. This takes log₂(n) steps → O(log n).'
    },
    {
      q: 'Binary search requires the input array to be:',
      options: ['Random order', 'Reverse sorted', 'Sorted', 'Circular'],
      correct: 2,
      explanation: 'Binary search works by comparing the target with the middle element to determine which half to eliminate. This only works if the array is sorted in a consistent order.'
    },
    {
      q: 'How many steps does binary search take to find an element in a sorted array of 1024 elements?',
      options: ['1024', '512', '10', '32'],
      correct: 2,
      explanation: 'log₂(1024) = 10. Binary search takes at most 10 comparisons to find any element in a 1024-element sorted array. This is the power of O(log n)!'
    }
  ],
  recursion: [
    {
      q: 'What is a "base case" in recursion?',
      options: ['The first recursive call', 'The condition that stops recursion', 'The main algorithm logic', 'A recursive call with no return value'],
      correct: 1,
      explanation: 'The base case is the condition that stops the recursion. Without a base case, the function would call itself infinitely, causing a stack overflow. Example: factorial(0) = 1.'
    },
    {
      q: 'What happens if a recursive function has no base case?',
      options: ['It returns 0', 'It runs forever then returns null', 'Stack overflow error', 'It automatically stops'],
      correct: 2,
      explanation: 'Without a base case, each recursive call adds a frame to the call stack indefinitely. Eventually the stack runs out of memory and a "Stack Overflow" error is thrown.'
    },
    {
      q: 'Time complexity of naive recursive Fibonacci (no memoization)?',
      options: ['O(n)', 'O(n log n)', 'O(2ⁿ)', 'O(n²)'],
      correct: 2,
      explanation: 'Naive Fibonacci has exponential time complexity O(2ⁿ) because each call makes two recursive calls, creating a binary recursion tree with ~2ⁿ nodes. Memoization reduces this to O(n).'
    },
    {
      q: 'How does memoization improve recursive algorithms?',
      options: ['By using more memory to avoid redundant computations', 'By reducing code length', 'By eliminating the base case', 'By sorting the input first'],
      correct: 0,
      explanation: 'Memoization caches the result of each subproblem. When the same subproblem is encountered again, it returns the cached result in O(1) instead of recomputing it, trading space for time.'
    }
  ]
};
