// ============================================================
// MODULE 2: DSA LECTURES
// ============================================================

class DSALectures {
  constructor(container) {
    this.container = container;
    this.currentTopic = DSA_TOPICS[0];
    this.speechSynthesis = window.speechSynthesis;
    this.isSpeaking = false;
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <div class="lecture-layout">
        <div class="lecture-sidebar">
          <h3>Topics</h3>
          ${DSA_TOPICS.map(t => `
            <button class="lecture-btn ${t.id === this.currentTopic.id ? 'active' : ''}"
              onclick="window._lectureInst.loadTopic('${t.id}')">
              <span>${t.icon}</span>
              <div>
                <div>${t.name}</div>
                <div style="font-size:0.72rem;color:var(--text-muted);font-weight:400">${t.sub}</div>
              </div>
            </button>
          `).join('')}
        </div>
        <div class="lecture-main" id="lecture-main">
          ${this.renderTopicContent(this.currentTopic)}
        </div>
      </div>
    `;
    window._lectureInst = this;
  }

  loadTopic(id) {
    this.stopSpeech();
    this.currentTopic = DSA_TOPICS.find(t => t.id === id) || DSA_TOPICS[0];
    // Update active button
    document.querySelectorAll('.lecture-btn').forEach((btn, i) => {
      btn.classList.toggle('active', DSA_TOPICS[i]?.id === id);
    });
    const main = document.getElementById('lecture-main');
    if (main) {
      main.innerHTML = this.renderTopicContent(this.currentTopic);
      main.classList.add('fade-in');
    }
  }

  renderTopicContent(topic) {
    const { lecture: l } = topic;
    return `
      <div class="lecture-topic-title">${topic.icon} ${topic.name}</div>
      <div class="lecture-meta">
        <span class="lecture-difficulty diff-${topic.difficulty}">${topic.difficulty}</span>
        <span class="lecture-duration">⏱ ${topic.duration}</span>
        <div class="voice-control">
          <button class="voice-btn" id="voice-btn" onclick="window._lectureInst.toggleSpeech()">
            🔊 Listen to Lesson
          </button>
        </div>
      </div>
      <div class="lecture-content">
        <p>${l.intro}</p>
        ${l.sections.map(s => `
          <h2>${s.title}</h2>
          ${s.code ? `
            <p>${s.content || ''}</p>
            <pre><code>${this.escapeHtml(s.code)}</code></pre>
          ` : `<p>${s.content}</p>`}
        `).join('')}
        <div class="lecture-complexity">
          <div class="complexity-box">
            <div class="complexity-label">⏱ Time Complexity</div>
            <div class="complexity-val">${l.timeComplexity}</div>
          </div>
          <div class="complexity-box">
            <div class="complexity-label">💾 Space Complexity</div>
            <div class="complexity-val">${l.spaceComplexity}</div>
          </div>
        </div>
        <div class="lecture-key-points">
          <h4>🎯 Key Takeaways</h4>
          ${l.keyPoints.map(kp => `<div class="key-point">${kp}</div>`).join('')}
        </div>
      </div>
      <div style="margin-top:32px;display:flex;gap:12px">
        <button class="btn-primary" onclick="window._lectureInst.openVisualizer('${topic.id}')">🎨 Explore Visualizer →</button>
        <button class="btn-ghost" onclick="window._lectureInst.startQuiz('${topic.id}')">📝 Take Quiz →</button>
      </div>
    `;
  }

  toggleSpeech() {
    if (this.isSpeaking) {
      this.stopSpeech();
    } else {
      this.startSpeech();
    }
  }

  startSpeech() {
    if (!this.speechSynthesis) return;
    const topic = this.currentTopic;
    const text = `Welcome to the lesson on ${topic.name}. ${topic.lecture.intro.replace(/<[^>]+>/g, ' ')}. 
      ${topic.lecture.sections.slice(0, 2).map(s => `${s.title}. ${(s.content || '').replace(/<[^>]+>/g, ' ')}`).join('. ')}. 
      Key takeaways: ${topic.lecture.keyPoints.join('. ')}.`;
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.88;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = 'en-US';
    
    utterance.onstart = () => {
      this.isSpeaking = true;
      const btn = document.getElementById('voice-btn');
      if (btn) { btn.textContent = '⏹ Stop Narration'; btn.classList.add('speaking'); }
    };
    utterance.onend = utterance.onerror = () => {
      this.isSpeaking = false;
      const btn = document.getElementById('voice-btn');
      if (btn) { btn.textContent = '🔊 Listen to Lesson'; btn.classList.remove('speaking'); }
    };
    
    this.speechSynthesis.cancel();
    this.speechSynthesis.speak(utterance);
  }

  stopSpeech() {
    if (this.speechSynthesis) this.speechSynthesis.cancel();
    this.isSpeaking = false;
    const btn = document.getElementById('voice-btn');
    if (btn) { btn.textContent = '🔊 Listen to Lesson'; btn.classList.remove('speaking'); }
  }

  openVisualizer(topicId) {
    this.stopSpeech();
    openModule('visualizer');
    setTimeout(() => {
      const dsMap = { 'arrays': 'array', 'linked-list': 'linked-list', 'stack': 'stack', 'queue': 'queue', 'binary-tree': 'binary-tree', 'graphs': 'graph' };
      if (window._vizInst && dsMap[topicId]) window._vizInst.switchDS(dsMap[topicId]);
    }, 400);
  }

  startQuiz(topicId) {
    this.stopSpeech();
    openModule('quiz');
    setTimeout(() => {
      if (window._quizInst) window._quizInst.startQuizForTopic(topicId);
    }, 400);
  }

  escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

// ============================================================
// MODULE 3: AI QUIZ ENGINE
// ============================================================

class AIQuizEngine {
  constructor(container) {
    this.container = container;
    this.selectedTopic = null;
    this.questions = [];
    this.currentQ = 0;
    this.score = 0;
    this.answered = false;
    this.results = [];
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <div class="quiz-layout">
        <div id="quiz-view">${this.renderTopicSelect()}</div>
      </div>
    `;
    window._quizInst = this;
  }

  renderTopicSelect() {
    return `
      <div style="text-align:center;margin-bottom:32px">
        <h2 style="font-size:1.6rem;font-weight:800;margin-bottom:8px">🎯 AI Quiz Engine</h2>
        <p style="color:var(--text-secondary)">Choose a topic and test your DSA knowledge with AI-generated questions</p>
      </div>
      <div class="quiz-topic-select">
        ${DSA_TOPICS.map(t => `
          <button class="qt-btn ${this.selectedTopic === t.id ? 'selected' : ''}" 
            onclick="window._quizInst.selectTopic('${t.id}')">
            <div style="font-size:1.5rem;margin-bottom:4px">${t.icon}</div>
            <div>${t.name}</div>
            <div style="font-size:0.72rem;color:var(--text-muted);margin-top:4px">${(QUIZ_QUESTIONS[t.id] || []).length} questions</div>
          </button>
        `).join('')}
      </div>
      <div style="text-align:center;margin-top:24px">
        <button class="btn-primary btn-lg" onclick="window._quizInst.startQuiz()" 
          ${this.selectedTopic ? '' : 'disabled style="opacity:0.5;cursor:not-allowed"'}>
          🚀 Start Quiz
        </button>
      </div>
    `;
  }

  selectTopic(id) {
    this.selectedTopic = id;
    document.getElementById('quiz-view').innerHTML = this.renderTopicSelect();
  }

  startQuizForTopic(topicId) {
    this.selectedTopic = topicId;
    this.startQuiz();
  }

  startQuiz() {
    if (!this.selectedTopic) return;
    const topicQs = QUIZ_QUESTIONS[this.selectedTopic] || [];
    if (!topicQs.length) { this.showToast('No questions available for this topic!'); return; }
    this.questions = this.shuffle([...topicQs]);
    this.currentQ = 0;
    this.score = 0;
    this.answered = false;
    this.results = [];
    document.getElementById('quiz-view').innerHTML = this.renderQuestion();
  }

  renderQuestion() {
    const q = this.questions[this.currentQ];
    const progress = ((this.currentQ) / this.questions.length) * 100;
    return `
      <div class="quiz-card fade-in">
        <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${progress}%"></div></div>
        <div class="quiz-progress-label">
          <span>Question ${this.currentQ + 1} of ${this.questions.length}</span>
          <div class="quiz-score-badge">⭐ ${this.score}/${this.questions.length}</div>
        </div>
        <div class="quiz-question">${q.q}</div>
        <div class="quiz-options">
          ${q.options.map((opt, i) => `
            <div class="quiz-option" id="opt-${i}" onclick="window._quizInst.selectAnswer(${i})">
              <div class="quiz-option-key">${String.fromCharCode(65+i)}</div>
              <span>${opt}</span>
            </div>
          `).join('')}
        </div>
        <div class="quiz-explanation" id="quiz-explanation"></div>
        <div class="quiz-actions">
          <span style="font-size:0.8rem;color:var(--text-muted)">${DSA_TOPICS.find(t => t.id === this.selectedTopic)?.icon} ${DSA_TOPICS.find(t => t.id === this.selectedTopic)?.name}</span>
          <button class="btn-primary" id="next-btn" onclick="window._quizInst.nextQuestion()" disabled style="opacity:0.4;cursor:not-allowed">
            ${this.currentQ < this.questions.length - 1 ? 'Next Question →' : 'See Results 🏆'}
          </button>
        </div>
      </div>
    `;
  }

  selectAnswer(idx) {
    if (this.answered) return;
    this.answered = true;
    const q = this.questions[this.currentQ];
    const isCorrect = idx === q.correct;
    if (isCorrect) this.score++;
    this.results.push({ correct: isCorrect, q: q.q });

    // Update UI
    document.querySelectorAll('.quiz-option').forEach((el, i) => {
      el.classList.remove('selected');
      if (i === idx) el.classList.add(isCorrect ? 'correct' : 'wrong');
      if (i === q.correct && !isCorrect) el.classList.add('correct');
    });

    const exp = document.getElementById('quiz-explanation');
    if (exp) {
      exp.textContent = (isCorrect ? '✅ Correct! ' : '❌ Incorrect. ') + q.explanation;
      exp.className = `quiz-explanation show ${isCorrect ? '' : 'wrong-exp'}`;
    }

    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) { nextBtn.disabled = false; nextBtn.style.opacity = '1'; nextBtn.style.cursor = 'pointer'; }
  }

  nextQuestion() {
    this.currentQ++;
    this.answered = false;
    if (this.currentQ >= this.questions.length) {
      document.getElementById('quiz-view').innerHTML = this.renderResults();
    } else {
      document.getElementById('quiz-view').innerHTML = this.renderQuestion();
    }
  }

  renderResults() {
    const pct = Math.round((this.score / this.questions.length) * 100);
    const grade = pct >= 80 ? '🏆 Excellent!' : pct >= 60 ? '👏 Good Job!' : '📚 Keep Studying!';
    const correct = this.results.filter(r => r.correct).length;
    const wrong = this.results.length - correct;
    
    // Update XP
    const gained = this.score * 10;
    window._appXP = (window._appXP || 0) + gained;
    window._topicsCompleted = (window._topicsCompleted || new Set());
    window._topicsCompleted.add(this.selectedTopic);
    updateProgressDisplay();

    return `
      <div class="quiz-card fade-in">
        <div class="quiz-results">
          <div style="font-size:3rem;margin-bottom:8px">${grade.split(' ')[0]}</div>
          <div class="results-score">${pct}%</div>
          <div class="results-label">${grade.split(' ').slice(1).join(' ')}</div>
          <div class="results-breakdown">
            <div class="rb-item">
              <span class="rb-val" style="color:var(--accent-green)">${correct}</span>
              <span class="rb-label">Correct</span>
            </div>
            <div class="rb-item">
              <span class="rb-val" style="color:#f87171">${wrong}</span>
              <span class="rb-label">Wrong</span>
            </div>
            <div class="rb-item">
              <span class="rb-val" style="color:var(--accent-yellow)">+${gained} XP</span>
              <span class="rb-label">Earned</span>
            </div>
          </div>
          <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
            <button class="btn-primary" onclick="window._quizInst.startQuiz()">🔄 Retry Quiz</button>
            <button class="btn-ghost" onclick="document.getElementById('quiz-view').innerHTML = window._quizInst.renderTopicSelect()">📚 Change Topic</button>
          </div>
        </div>
      </div>
    `;
  }

  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  showToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = 'position:fixed;top:80px;right:32px;background:rgba(99,102,241,0.9);color:white;padding:10px 20px;border-radius:12px;z-index:9999;font-weight:600;font-size:0.85rem;backdrop-filter:blur(10px)';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
  }
}
