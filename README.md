# 🧩 DSA Vista — Interactive Learning App

> An AI-powered, interactive Data Structures & Algorithms learning platform with
> 2.5D animations, voice narration, quizzes, step-by-step simulations, and drag-and-drop practice.

---

## 🚀 How to Run

**Option 1 — Just open in browser (simplest):**
```
Double-click index.html
```

**Option 2 — Local dev server (recommended):**
```bash
npx serve .
# Then open http://localhost:3000
```

**Option 3 — Deploy online:**
Drag this entire folder to → https://app.netlify.com/drop

---

## 📁 Project Structure

```
DSA-Vista/
│
├── index.html                  ← Main entry point (Home Dashboard)
│
├── assets/
│   ├── css/
│   │   └── style.css           ← Full design system (dark theme, animations, layouts)
│   │
│   └── js/
│       ├── data.js             ← All DSA topic content + 40+ quiz questions
│       ├── visualizer.js       ← Module 1: DS Visualizer (Array, Stack, Queue, LL, BST, Graph)
│       ├── lectures-quiz.js    ← Module 2 & 3: DSA Lectures + AI Quiz Engine
│       ├── simulation-playground.js  ← Module 4 & 5: Algo Simulation + Practice Playground
│       └── main.js             ← App controller (routing, progress, XP system)
│
└── README.md                   ← You are here
```

---

## 🎓 Modules

| # | Module | What it does |
|---|--------|-------------|
| 1 | **DS Visualizer** | Animate Array, Stack, Queue, Linked List, BST, Graph live |
| 2 | **DSA Lectures** | AI-style lessons with voice narration & code examples |
| 3 | **AI Quiz Engine** | 40+ MCQs with instant feedback & XP scoring |
| 4 | **Algo Simulation** | Bubble/Merge/Quick Sort + Binary Search step-by-step |
| 5 | **Practice Playground** | Drag-and-drop: arrange LL nodes, build BST, trace algos |

---

## 📚 Topics Covered

- 📊 Arrays — insert · search · sort
- 🔗 Linked List — singly · doubly · circular
- 📚 Stack — push · pop · LIFO
- 🚶 Queue — enqueue · dequeue · FIFO
- 🌳 Binary Tree — BST · traversals
- 🕸️ Graphs — BFS · DFS · adjacency
- 🔢 Sorting — bubble · merge · quick
- 🔍 Searching — linear · binary
- 🔄 Recursion — base case · call stack

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **Vanilla CSS** — Custom design system, dark mode, animations
- **Vanilla JavaScript** — All logic, no frameworks
- **Web Speech API** — Voice narration in lectures
- **SVG** — Tree and graph visualizations

---

## ✨ Features

- ⭐ XP progress system
- 🔊 Voice narration (Web Speech API)
- 🎨 2.5D animated data structure visualizations
- 📱 Fully responsive (mobile-friendly)
- 🌙 Premium dark mode UI
- 🎯 Per-topic quizzes with AI explanations
- 🖱️ Drag-and-drop practice activities

---

*Built for the Interactive AI Learning App contest — Education + 3D + Quiz*
