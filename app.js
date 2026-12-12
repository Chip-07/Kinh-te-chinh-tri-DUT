(() => {
  const STORAGE_PROGRESS_KEY = 'ktct_dut_progress_v1';
  const STORAGE_EXAM_KEY = 'ktct_dut_exam_scores_v1';
  const STORAGE_EXAM_HISTORY_KEY = 'ktct_dut_exam_history_v1';
  const STORAGE_THEME_KEY = 'ktct_dut_theme_v1';

  // Flattened list of all 190 chapter questions
  const ALL_QUESTIONS = CHAPTERS.flatMap((ch) => ch.questions);

  const G_FACTORS_TABLE_HTML = `
    <div class="exp-table-wrap">
      <div class="exp-table-title">📊 Các nhân tố ảnh hưởng đến lượng giá trị hàng hóa (G)</div>
      <table class="exp-table">
        <thead>
          <tr>
            <th>Nhân tố</th>
            <th>Tổng giá trị hàng hóa<br><small>(VD: 60 phút)</small></th>
            <th>Tổng sản phẩm<br><small>(VD: 6 sp)</small></th>
            <th>Giá trị 1 đơn vị HH<br><small>(VD: 10 phút/sp)</small></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Cường độ lao động ↑</strong><br><small>(hao phí sức lao động)</small></td>
            <td><span class="badge-up">Tăng</span></td>
            <td><span class="badge-up">Tăng</span></td>
            <td><span class="badge-same">Không thay đổi</span></td>
          </tr>
          <tr>
            <td><strong>2. Thời gian lao động ↑</strong></td>
            <td><span class="badge-up">Tăng</span></td>
            <td><span class="badge-up">Tăng</span></td>
            <td><span class="badge-same">Không thay đổi</span></td>
          </tr>
          <tr>
            <td><strong>3. Năng suất lao động ↑</strong></td>
            <td><span class="badge-same">Không thay đổi</span></td>
            <td><span class="badge-up">Tăng</span></td>
            <td><span class="badge-down">Giảm</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  const TB_ACCUMULATION_TABLE_HTML = `
    <div class="exp-table-wrap">
      <div class="exp-table-title">📊 So sánh Tích tụ tư bản và Tập trung tư bản</div>
      <table class="exp-table exp-table-2col">
        <thead>
          <tr>
            <th>Tích tụ TB</th>
            <th>Tập trung TB</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span class="badge-up">↑ Quy mô TB cá biệt</span>
              <div class="exp-table-sub">↳ TB hóa <strong>m</strong> <small>(giá trị thặng dư)</small></div>
            </td>
            <td>
              <span class="badge-up">↑ Quy mô TB cá biệt</span>
              <div class="exp-table-sub">↳ Sáp nhập các <strong>TBCB</strong> có sẵn</div>
            </td>
          </tr>
          <tr>
            <td><span class="badge-up">↑ Quy mô TBXH</span></td>
            <td><span class="badge-same">Quy mô TBXH không đổi</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  const LAW_POLICY_TABLE_HTML = `
    <div class="exp-table-wrap">
      <div class="exp-table-title">📊 So sánh Quy luật kinh tế và Chính sách kinh tế</div>
      <table class="exp-table">
        <thead>
          <tr>
            <th>Tiêu chí</th>
            <th>Quy luật KT</th>
            <th>Chính sách KT</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Tính chất</strong></td>
            <td>Mang tính <strong>khách quan</strong>, không thay đổi được</td>
            <td>Thay đổi được, mang tính chất <strong>chủ quan</strong></td>
          </tr>
          <tr>
            <td><strong>Cơ sở hình thành</strong></td>
            <td>Hoạt động KT → thiết lập quan hệ KT → quy luật KT</td>
            <td>Quy luật KT → chính sách KT</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  const MONOPOLY_TABLE_HTML = `
    <div class="exp-table-wrap">
      <div class="exp-table-title">📊 Các hình thức tổ chức độc quyền</div>
      <table class="exp-table">
        <thead>
          <tr>
            <th>Đặc điểm</th>
            <th>Cartel<br><small>(Các-ten)</small></th>
            <th>Syndicate<br><small>(Xanh-đi-ca)</small></th>
            <th>Trust<br><small>(Tờ-rớt)</small></th>
            <th>Consortium<br><small>(Công-xooc-xi-om)</small></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Các xí nghiệp tham gia</strong></td>
            <td>Độc lập / Tự do về sản xuất và lưu thông</td>
            <td>Độc lập về SX nhưng <strong>Mất độc lập về LT</strong></td>
            <td>Mất độc lập về SX và LT</td>
            <td>Tập hợp nhiều Trust<br>Mất độc lập về SX và LT</td>
          </tr>
          <tr>
            <td><strong>Tổ chức Độc quyền</strong></td>
            <td>Mức độ ĐQ không cao về SX và LT</td>
            <td>Độc quyền LT</td>
            <td>Độc quyền về SX và LT</td>
            <td>Độc quyền về SX và LT</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  function getExplanationTablesHtml(q) {
    let html = '';
    if (q.showGTable) html += G_FACTORS_TABLE_HTML;
    if (q.showTbTable) html += TB_ACCUMULATION_TABLE_HTML;
    if (q.showLawTable) html += LAW_POLICY_TABLE_HTML;
    if (q.showMonopolyTable) html += MONOPOLY_TABLE_HTML;
    return html;
  }

  // State
  let progressMap = loadJSON(STORAGE_PROGRESS_KEY, {}); // { [qId]: { chosen: boolean, correct: boolean } }
  let examBestScores = loadJSON(STORAGE_EXAM_KEY, {});  // { [examId]: { bestCorrect: number, total: number } }
  let examHistoryMap = loadJSON(STORAGE_EXAM_HISTORY_KEY, {}); // { [examId]: Array<Attempt> }

  let currentMode = 'practice'; // 'practice' | 'exam'
  let practiceSession = {
    title: '',
    modeKey: '', // 'all' | 'wrong' | 'chapter_X'
    questions: [],
    index: 0,
    answers: {} // local session answers { [qId]: boolean }
  };

  let examSession = {
    exam: null,
    questions: [],
    index: 0,
    answers: {}, // { [qId]: boolean }
    flagged: new Set(),
    secondsLeft: 0,
    totalSeconds: 0,
    timerId: null
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  const views = {
    practiceHome: $('practiceHomeView'),
    practiceQuiz: $('practiceQuizView'),
    examHome: $('examHomeView'),
    examQuiz: $('examQuizView'),
    examResult: $('examResultView'),
    calcHome: $('calcHomeView')
  };

  function showView(name) {
    Object.entries(views).forEach(([k, el]) => {
      el.classList.toggle('hidden', k !== name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota errors
    }
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ==================== THEME ====================
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME_KEY) || 'light';
    applyTheme(saved);
    $('themeToggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(STORAGE_THEME_KEY, next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  // ==================== NAVIGATION ====================
  function switchMainMode(mode) {
    if (examSession.timerId) {
      if (!confirm('Bạn đang trong giờ thi thử. Thoát ra sẽ hủy bài thi hiện tại. Tiếp tục?')) {
        return;
      }
      stopExamTimer();
    }
    currentMode = mode;
    $('navPractice').classList.toggle('active', mode === 'practice');
    $('navExam').classList.toggle('active', mode === 'exam');
    $('navCalc').classList.toggle('active', mode === 'calc');

    if (mode === 'practice') {
      renderPracticeHome();
      showView('practiceHome');
    } else if (mode === 'exam') {
      renderExamHome();
      showView('examHome');
    } else {
      renderCalcProblems();
      showView('calcHome');
    }
  }

  // ==================== PRACTICE HOME ====================
  function renderPracticeHome() {
    const doneCount = Object.keys(progressMap).length;
    const correctCount = Object.values(progressMap).filter((p) => p.correct).length;
    const wrongCount = ALL_QUESTIONS.filter((q) => progressMap[q.id] && !progressMap[q.id].correct).length;
    const accuracy = doneCount > 0 ? Math.round((correctCount / doneCount) * 100) : 0;

    $('statDone').textContent = `${doneCount}/${ALL_QUESTIONS.length}`;
    $('statCorrect').textContent = correctCount;
    $('statWrong').textContent = wrongCount;
    $('statAccuracy').textContent = `${accuracy}%`;

    const wrongBtn = $('startWrongBtn');
    wrongBtn.textContent = `Ôn lại (${wrongCount} câu)`;
    wrongBtn.disabled = wrongCount === 0;
    $('wrongCountDesc').textContent =
      wrongCount > 0
        ? `Hiện có ${wrongCount} câu bạn từng trả lời sai. Hãy ôn lại để nắm chắc!`
        : 'Bạn chưa có câu nào làm sai. Tiếp tục phát huy nhé!';

    const grid = $('chaptersGrid');
    grid.innerHTML = '';

    CHAPTERS.forEach((ch) => {
      const total = ch.questions.length;
      const done = ch.questions.filter((q) => progressMap[q.id]).length;
      const correct = ch.questions.filter((q) => progressMap[q.id]?.correct).length;
      const pct = Math.round((done / total) * 100);

      const card = document.createElement('div');
      card.className = 'chapter-card';
      card.innerHTML = `
        <div>
          <div class="chapter-top">
            <span class="pill pill-blue">${ch.shortTitle}</span>
            <span class="chapter-count">${total} câu</span>
          </div>
          <h4 style="margin-top: 10px;">${ch.title.replace(/^Chương \d+:\s*/, '')}</h4>
        </div>
        <div>
          <div class="mini-progress">
            <div class="mini-progress-fill" style="width: ${pct}%"></div>
          </div>
          <div class="chapter-meta-row">
            <span>Đã làm: ${done}/${total}</span>
            <span>Đúng: ${correct}/${done || 0}</span>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 12px;">
            <button class="btn btn-primary btn-sm" style="flex: 1;" data-chap="${ch.id}" data-shuffle="0">Ôn chương</button>
            <button class="btn btn-outline btn-sm" data-chap="${ch.id}" data-shuffle="1" title="Xáo trộn câu hỏi trong chương">🔀</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('button[data-chap]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chapId = Number(btn.dataset.chap);
        const shouldShuffle = btn.dataset.shuffle === '1';
        const ch = CHAPTERS.find((c) => c.id === chapId);
        startPracticeSession(ch.title, `chapter_${chapId}`, ch.questions, shouldShuffle);
      });
    });
  }

  // ==================== PRACTICE QUIZ ====================
  function startPracticeSession(title, modeKey, questions, shuffled = false) {
    const list = shuffled ? shuffleArray(questions) : [...questions];
    // Pre-populate session answers from saved progress if not wrong-review mode
    const answers = {};
    if (modeKey !== 'wrong') {
      list.forEach((q) => {
        if (progressMap[q.id]) {
          answers[q.id] = progressMap[q.id].chosen;
        }
      });
    }

    // Start at first unanswered question if any, else 0
    let startIdx = list.findIndex((q) => answers[q.id] === undefined);
    if (startIdx === -1) startIdx = 0;

    practiceSession = {
      title,
      modeKey,
      questions: list,
      index: startIdx,
      answers
    };

    $('practiceTitle').textContent = title;
    showView('practiceQuiz');
    renderPracticeQuestion();
  }

  function renderPracticeQuestion() {
    const { questions, index, answers } = practiceSession;
    const q = questions[index];
    const total = questions.length;
    const chosen = answers[q.id];
    const isAnswered = chosen !== undefined;

    $('practiceCounter').textContent = `Câu ${index + 1} / ${total}`;
    $('qChapterBadge').textContent = `Chương ${q.chapter} · Câu ${q.num}`;
    $('practiceQuestionText').textContent = q.question;

    // Progress bar & live correct/wrong stats (based on answered in this session)
    const answeredItems = questions.filter((item) => answers[item.id] !== undefined);
    const answeredCount = answeredItems.length;
    const sessionCorrect = answeredItems.filter((item) => answers[item.id] === item.answer).length;
    const sessionWrong = answeredCount - sessionCorrect;

    $('practiceProgressBar').style.width = `${Math.round((answeredCount / total) * 100)}%`;
    $('practiceScoreSummary').innerHTML = `<span class="text-success">✅ Đúng: ${sessionCorrect}</span> · <span class="text-danger">❌ Sai: ${sessionWrong}</span>`;
    $('sidebarStats').textContent = `${answeredCount}/${total} (Đúng ${sessionCorrect} · Sai ${sessionWrong})`;

    // Options
    const btnTrue = $('btnTrue');
    const btnFalse = $('btnFalse');

    [btnTrue, btnFalse].forEach((btn) => {
      const val = btn.dataset.val === 'true';
      btn.className = 'tf-btn';
      btn.disabled = isAnswered;

      if (isAnswered) {
        if (val === q.answer) {
          btn.classList.add('is-correct');
        } else if (val === chosen && chosen !== q.answer) {
          btn.classList.add('is-wrong');
        }
      }
    });

    // Explanation (ALWAYS shown after answering, whether right or wrong!)
    const expBox = $('practiceExplanation');
    const expStatus = $('explanationStatus');
    const expText = $('explanationText');

    if (isAnswered) {
      const isRight = chosen === q.answer;
      expBox.classList.remove('hidden', 'status-correct', 'status-wrong');
      expBox.classList.add(isRight ? 'status-correct' : 'status-wrong');
      const answerLabel = q.answer ? 'ĐÚNG' : 'SAI';
      expStatus.textContent = isRight
        ? `✅ Chính xác! Đáp án là ${answerLabel}.`
        : `❌ Chưa chính xác! Đáp án đúng là ${answerLabel}.`;
      expText.textContent = q.explanation;
      expBox.querySelectorAll('.exp-table-wrap').forEach((el) => el.remove());
      const tablesHtml = getExplanationTablesHtml(q);
      if (tablesHtml) {
        expBox.insertAdjacentHTML('beforeend', tablesHtml);
      }
    } else {
      expBox.classList.add('hidden');
      expBox.querySelectorAll('.exp-table-wrap').forEach((el) => el.remove());
    }

    // Navigation buttons
    $('practicePrevBtn').disabled = index === 0;
    $('practiceNextBtn').textContent = index === total - 1 ? 'Hoàn thành ✓' : 'Câu tiếp theo →';

    renderPracticeGrid();
  }

  function handlePracticeAnswer(val) {
    const q = practiceSession.questions[practiceSession.index];
    if (practiceSession.answers[q.id] !== undefined) return;

    const isRight = val === q.answer;
    practiceSession.answers[q.id] = val;
    progressMap[q.id] = { chosen: val, correct: isRight };
    saveJSON(STORAGE_PROGRESS_KEY, progressMap);

    renderPracticeQuestion();
  }

  function renderPracticeGrid() {
    const grid = $('practiceQuestionGrid');
    grid.innerHTML = '';
    const { questions, index, answers } = practiceSession;

    questions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.className = 'q-dot';
      btn.textContent = idx + 1;
      if (idx === index) btn.classList.add('current');

      const chosen = answers[q.id];
      if (chosen !== undefined) {
        btn.classList.add(chosen === q.answer ? 'correct' : 'wrong');
      }

      btn.addEventListener('click', () => {
        practiceSession.index = idx;
        renderPracticeQuestion();
      });
      grid.appendChild(btn);
    });
  }

  // ==================== EXAM HOME ====================
  function renderExamHome() {
    const grid = $('examsGrid');
    grid.innerHTML = '';

    MOCK_EXAMS.forEach((exam) => {
      const best = examBestScores[exam.id];
      const history = examHistoryMap[exam.id] || [];
      const bestScore10 = best ? Math.max(3, Math.min(10, 3 + best.bestCorrect)) : 0;
      const bestText = best
        ? `Điểm cao nhất: ${bestScore10}/10đ`
        : 'Chưa làm lần nào';

      const card = document.createElement('div');
      card.className = 'exam-card';
      const actionsHtml = history.length > 0
        ? `
          <div class="exam-card-actions">
            <button class="btn btn-primary" data-exam-id="${exam.id}">↺ Thi lại</button>
            <button class="btn btn-outline" data-history-id="${exam.id}">📋 Xem lịch sử thi</button>
          </div>
        `
        : `<button class="btn btn-primary btn-block" data-exam-id="${exam.id}">Bắt đầu thi thử</button>`;

      card.innerHTML = `
        <div>
          <h4>${exam.title}</h4>
          <p style="font-size: 13.5px; color: var(--text-muted); margin-top: 6px;">${bestText}</p>
        </div>
        ${actionsHtml}
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('button[data-exam-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exam = MOCK_EXAMS.find((e) => e.id === btn.dataset.examId);
        if (exam) startExam(exam);
      });
    });

    grid.querySelectorAll('button[data-history-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exam = MOCK_EXAMS.find((e) => e.id === btn.dataset.historyId);
        if (exam) openExamHistory(exam);
      });
    });
  }

  // ==================== EXAM TAKING ====================
  function startExam(exam) {
    stopExamTimer();
    const totalSec = exam.durationMinutes * 60;
    examSession = {
      exam,
      questions: exam.questions,
      index: 0,
      answers: {},
      flagged: new Set(),
      secondsLeft: totalSec,
      totalSeconds: totalSec,
      timerId: null
    };

    $('examTitle').textContent = exam.title;
    $('examEssayCard').classList.remove('hidden');
    if (exam.calcEssay) {
      $('examEssayTitle').textContent = exam.calcEssay.title;
      $('examEssayPrompt').innerHTML = exam.calcEssay.promptHtml;
    } else {
      $('examEssayTitle').textContent = 'Phần Tự luận tính toán (3 điểm)';
      $('examEssayPrompt').innerHTML =
        '<p style="color: var(--text-muted);">Đề thi này chưa có dữ liệu câu tự luận tính toán. Khi nộp bài, hệ thống vẫn mặc định cộng sẵn 3 điểm phần tự luận.</p>';
    }

    showView('examQuiz');
    renderExamQuestion();
    startExamTimer();
  }

  function startExamTimer() {
    updateTimerDisplay();
    examSession.timerId = setInterval(() => {
      examSession.secondsLeft -= 1;
      updateTimerDisplay();
      if (examSession.secondsLeft <= 0) {
        stopExamTimer();
        alert('Hết thời gian làm bài! Hệ thống sẽ tự động nộp bài.');
        submitExam(true);
      }
    }, 1000);
  }

  function stopExamTimer() {
    if (examSession.timerId) {
      clearInterval(examSession.timerId);
      examSession.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const s = Math.max(0, examSession.secondsLeft);
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    const el = $('examTimer');
    el.textContent = `⏱ ${mm}:${ss}`;
    el.classList.toggle('timer-low', s <= 120);
  }

  function renderExamQuestion() {
    const { questions, index, answers, flagged } = examSession;
    const q = questions[index];
    const total = questions.length;
    const chosen = answers[q.id];

    $('examCounter').textContent = `Câu ${index + 1} / ${total}`;
    $('examQBadge').textContent = `Câu ${index + 1}`;
    $('examQuestionText').textContent = q.question;

    const flagBtn = $('examFlagBtn');
    const isFlagged = flagged.has(q.id);
    flagBtn.textContent = isFlagged ? '🚩 Đã đánh dấu' : '🚩 Đánh dấu phân vân';
    flagBtn.classList.toggle('btn-warning', isFlagged);
    flagBtn.classList.toggle('btn-outline', !isFlagged);

    const btnTrue = $('examBtnTrue');
    const btnFalse = $('examBtnFalse');
    btnTrue.className = 'tf-btn' + (chosen === true ? ' selected' : '');
    btnFalse.className = 'tf-btn' + (chosen === false ? ' selected' : '');

    $('examPrevBtn').disabled = index === 0;
    $('examNextBtn').disabled = index === total - 1;

    const answeredCount = Object.keys(answers).length;
    $('examAnsweredCount').textContent = `${answeredCount}/${total}`;

    renderExamGrid();
  }

  function renderExamGrid() {
    const grid = $('examQuestionGrid');
    grid.innerHTML = '';
    const { questions, index, answers, flagged } = examSession;

    questions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.className = 'q-dot';
      btn.textContent = idx + 1;
      if (idx === index) btn.classList.add('current');
      if (flagged.has(q.id)) {
        btn.classList.add('flagged');
      } else if (answers[q.id] !== undefined) {
        btn.classList.add('answered');
      }

      btn.addEventListener('click', () => {
        examSession.index = idx;
        renderExamQuestion();
      });
      grid.appendChild(btn);
    });
  }

  function formatAttemptTime(ts) {
    try {
      const d = new Date(ts);
      const hh = String(d.getHours()).padStart(2, '0');
      const mi = String(d.getMinutes()).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const mo = String(d.getMonth() + 1).padStart(2, '0');
      return `${hh}:${mi} · ${dd}/${mo}`;
    } catch {
      return '';
    }
  }

  function renderExamResult(exam, attempt, historyList = [], activeIndex = 0) {
    examSession.exam = exam;
    const questions = exam.questions;
    const { answers, correctCount, wrongCount, total, score10, usedSec } = attempt;
    const usedMin = String(Math.floor(usedSec / 60)).padStart(2, '0');
    const usedS = String(usedSec % 60).padStart(2, '0');

    // History selector bar (shown when viewing history or when multiple attempts exist)
    const historyBar = $('examHistoryBar');
    if (historyList.length > 0) {
      historyBar.classList.remove('hidden');
      $('historyCountLabel').textContent = `${historyList.length} lần thi đã lưu`;
      const listEl = $('examHistoryList');
      listEl.innerHTML = '';
      historyList.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'history-pill' + (idx === activeIndex ? ' active' : '');
        const attemptNum = historyList.length - idx;
        btn.innerHTML = `<strong>Lần ${attemptNum}</strong> · ${item.score10}/10đ <small>(${formatAttemptTime(item.timestamp)})</small>`;
        btn.addEventListener('click', () => {
          renderExamResult(exam, item, historyList, idx);
        });
        listEl.appendChild(btn);
      });
    } else {
      historyBar.classList.add('hidden');
    }

    $('resultScore10').textContent = score10;
    $('resultExamName').textContent = exam.title;
    $('resultScoreNote').textContent = total === 7
      ? `Đã cộng sẵn 3 điểm tự luận tính toán + ${correctCount} điểm Đúng/Sai (sai ${wrongCount} câu bị trừ ${wrongCount} điểm · min 3, max 10).`
      : `Quy đổi thang điểm 10 cho đề thi thử ngẫu nhiên ${total} câu.`;
    $('resultCorrectCount').textContent = `${correctCount}/${total}`;
    $('resultWrongCount').textContent = wrongCount;
    $('resultTimeUsed').textContent = `${usedMin}:${usedS}`;

    if (correctCount === total) {
      $('resultHeadline').textContent = 'Xuất sắc! Bạn đã trả lời đúng tất cả!';
    } else if (correctCount >= Math.ceil(total * 0.7)) {
      $('resultHeadline').textContent = 'Làm tốt lắm! Tiếp tục ôn thêm nhé.';
    } else {
      $('resultHeadline').textContent = 'Cần ôn tập kỹ hơn ở các câu sai bên dưới!';
    }

    if (exam.calcEssay) {
      $('resultEssayCard').classList.remove('hidden');
      $('resultEssayTitle').textContent = exam.calcEssay.title;
      $('resultEssayPrompt').innerHTML = exam.calcEssay.promptHtml;
      $('resultEssaySolutionBody').innerHTML = exam.calcEssay.solutionHtml;
      $('resultEssaySolutionBox').classList.add('hidden');
      const toggleBtn = $('resultEssayToggleBtn');
      toggleBtn.textContent = '👁️ Hiện đáp án & Lời giải';
      toggleBtn.classList.add('btn-primary');
      toggleBtn.classList.remove('btn-outline');
    } else {
      $('resultEssayCard').classList.add('hidden');
    }

    const reviewList = $('examReviewList');
    reviewList.innerHTML = '';
    questions.forEach((q, idx) => {
      const userAns = answers[q.id];
      const isCorrect = userAns === q.answer;
      const userLabel = userAns === undefined ? 'Chưa chọn' : userAns ? 'ĐÚNG' : 'SAI';
      const rightLabel = q.answer ? 'ĐÚNG' : 'SAI';

      const card = document.createElement('div');
      card.className = `review-card ${isCorrect ? 'review-correct' : 'review-wrong'}`;
      card.innerHTML = `
        <div class="review-top">
          <span class="pill pill-blue">Câu ${idx + 1}</span>
          <span class="${isCorrect ? 'text-success' : 'text-danger'}" style="font-weight: 700; font-size: 14px;">
            ${isCorrect ? '✅ Chính xác' : '❌ Chưa đúng'}
          </span>
        </div>
        <div class="review-q">${q.question}</div>
        <div class="review-answers">
          <span>Bạn chọn: <strong class="${isCorrect ? 'text-success' : 'text-danger'}">${userLabel}</strong></span>
          <span>Đáp án đúng: <strong class="text-success">${rightLabel}</strong></span>
        </div>
        <div class="review-exp">
          <strong>Giải thích:</strong> ${q.explanation}
          ${getExplanationTablesHtml(q)}
        </div>
      `;
      reviewList.appendChild(card);
    });

    showView('examResult');
  }

  function openExamHistory(exam) {
    const history = examHistoryMap[exam.id] || [];
    if (history.length === 0) {
      startExam(exam);
      return;
    }
    renderExamResult(exam, history[0], history, 0);
  }

  function submitExam(force = false) {
    const { exam, questions, answers, totalSeconds, secondsLeft } = examSession;
    const unanswered = questions.length - Object.keys(answers).length;

    if (!force && unanswered > 0) {
      if (!confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài chứ?`)) {
        return;
      }
    }

    stopExamTimer();

    let correctCount = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) correctCount += 1;
    });

    const total = questions.length;
    const wrongCount = total - correctCount;
    const score10 = total === 7
      ? Math.max(3, Math.min(10, 10 - wrongCount)).toFixed(1)
      : ((correctCount / total) * 10).toFixed(1);
    const usedSec = Math.max(0, totalSeconds - secondsLeft);

    const attempt = {
      timestamp: Date.now(),
      score10,
      correctCount,
      wrongCount,
      total,
      usedSec,
      answers: { ...answers }
    };

    let historyList = [];
    // Save best score & attempt history if official mock exam
    if (!exam.isRandom) {
      const prev = examBestScores[exam.id];
      if (!prev || correctCount > prev.bestCorrect) {
        examBestScores[exam.id] = { bestCorrect: correctCount, total };
        saveJSON(STORAGE_EXAM_KEY, examBestScores);
      }
      const existing = examHistoryMap[exam.id] || [];
      historyList = [attempt, ...existing].slice(0, 20);
      examHistoryMap[exam.id] = historyList;
      saveJSON(STORAGE_EXAM_HISTORY_KEY, examHistoryMap);
    }

    renderExamResult(exam, attempt, historyList, 0);
  }

  // ==================== CALCULATION ESSAY PROBLEMS ====================
  let allCalcRevealed = false;

  function renderFormulas() {
    const grid = $('formulasGrid');
    if (!grid || grid.children.length > 0) return;
    FORMULAS.forEach((f) => {
      const item = document.createElement('div');
      item.className = 'formula-item';
      item.innerHTML = `
        <div class="formula-head">
          <span class="formula-num">${f.num}</span>
          <span class="formula-name">${f.name}</span>
        </div>
        <div class="formula-eq">${f.formula}</div>
        ${f.note ? `<div class="formula-note">${f.note}</div>` : ''}
      `;
      grid.appendChild(item);
    });
  }

  function renderCalcProblems() {
    renderFormulas();
    const list = $('calcProblemsList');
    if (!list) return;
    $('calcTotalCount').textContent = CALC_PROBLEMS.length;
    allCalcRevealed = false;
    $('toggleAllCalcBtn').textContent = '👁️ Hiện tất cả đáp án';
    list.innerHTML = '';

    CALC_PROBLEMS.forEach((prob) => {
      const card = document.createElement('article');
      card.className = 'calc-card';
      card.innerHTML = `
        <div class="calc-card-header">
          <span class="pill pill-blue">${prob.badge}</span>
          <h4>${prob.title}</h4>
        </div>
        <div class="calc-prompt">${prob.promptHtml}</div>
        <div class="calc-actions">
          <button class="btn btn-primary btn-sm calc-toggle-btn" type="button">👁️ Hiện đáp án &amp; Lời giải</button>
        </div>
        <div class="calc-solution hidden">
          <div class="calc-solution-title">✅ Đáp án &amp; Lời giải chi tiết</div>
          <div class="calc-solution-body">${prob.solutionHtml}</div>
        </div>
      `;

      const toggleBtn = card.querySelector('.calc-toggle-btn');
      const solBox = card.querySelector('.calc-solution');
      toggleBtn.addEventListener('click', () => {
        const isHidden = solBox.classList.toggle('hidden');
        toggleBtn.textContent = isHidden ? '👁️ Hiện đáp án & Lời giải' : '🙈 Ẩn đáp án';
        toggleBtn.classList.toggle('btn-primary', isHidden);
        toggleBtn.classList.toggle('btn-outline', !isHidden);
      });

      list.appendChild(card);
    });
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    $('brandHome').addEventListener('click', () => switchMainMode('practice'));
    $('navPractice').addEventListener('click', () => switchMainMode('practice'));
    $('navCalc').addEventListener('click', () => switchMainMode('calc'));
    $('navExam').addEventListener('click', () => switchMainMode('exam'));
    $('homeGoCalc').addEventListener('click', () => switchMainMode('calc'));
    $('homeGoExam').addEventListener('click', () => switchMainMode('exam'));

    $('toggleAllCalcBtn').addEventListener('click', () => {
      allCalcRevealed = !allCalcRevealed;
      $('toggleAllCalcBtn').textContent = allCalcRevealed ? '🙈 Ẩn tất cả đáp án' : '👁️ Hiện tất cả đáp án';
      document.querySelectorAll('#calcProblemsList .calc-card').forEach((card) => {
        const solBox = card.querySelector('.calc-solution');
        const toggleBtn = card.querySelector('.calc-toggle-btn');
        solBox.classList.toggle('hidden', !allCalcRevealed);
        toggleBtn.textContent = allCalcRevealed ? '🙈 Ẩn đáp án' : '👁️ Hiện đáp án & Lời giải';
        toggleBtn.classList.toggle('btn-primary', !allCalcRevealed);
        toggleBtn.classList.toggle('btn-outline', allCalcRevealed);
      });
    });

    // Practice Home buttons
    $('startAllOrdered').addEventListener('click', () => {
      startPracticeSession('Ôn tổng hợp 190 câu (Theo thứ tự)', 'all', ALL_QUESTIONS, false);
    });
    $('startAllShuffled').addEventListener('click', () => {
      startPracticeSession('Ôn tổng hợp 190 câu (Xáo trộn)', 'all', ALL_QUESTIONS, true);
    });
    $('startWrongBtn').addEventListener('click', () => {
      const wrongQs = ALL_QUESTIONS.filter((q) => progressMap[q.id] && !progressMap[q.id].correct);
      if (wrongQs.length > 0) {
        startPracticeSession(`Ôn lại các câu làm sai (${wrongQs.length} câu)`, 'wrong', wrongQs, true);
      }
    });
    $('resetProgressBtn').addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn xóa toàn bộ tiến độ ôn tập 190 câu không?')) {
        progressMap = {};
        saveJSON(STORAGE_PROGRESS_KEY, progressMap);
        renderPracticeHome();
      }
    });

    // Practice Quiz controls
    $('practiceBackBtn').addEventListener('click', () => {
      renderPracticeHome();
      showView('practiceHome');
    });
    $('practiceShuffleBtn').addEventListener('click', () => {
      practiceSession.questions = shuffleArray(practiceSession.questions);
      practiceSession.index = 0;
      renderPracticeQuestion();
    });
    $('practiceResetSetBtn').addEventListener('click', () => {
      if (confirm('Làm lại từ đầu bộ câu hỏi hiện tại?')) {
        practiceSession.questions.forEach((q) => {
          delete practiceSession.answers[q.id];
          delete progressMap[q.id];
        });
        saveJSON(STORAGE_PROGRESS_KEY, progressMap);
        practiceSession.index = 0;
        renderPracticeQuestion();
      }
    });

    $('btnTrue').addEventListener('click', () => handlePracticeAnswer(true));
    $('btnFalse').addEventListener('click', () => handlePracticeAnswer(false));

    $('practicePrevBtn').addEventListener('click', () => {
      if (practiceSession.index > 0) {
        practiceSession.index -= 1;
        renderPracticeQuestion();
      }
    });
    $('practiceNextBtn').addEventListener('click', () => {
      if (practiceSession.index < practiceSession.questions.length - 1) {
        practiceSession.index += 1;
        renderPracticeQuestion();
      } else {
        renderPracticeHome();
        showView('practiceHome');
      }
    });

    // Exam Home: Random 7-question exam proportional to chapter weights out of 190
    function createProportionalRandomQuestions(targetTotal = 7) {
      const totalBank = ALL_QUESTIONS.length;
      const allocations = CHAPTERS.map((ch) => {
        const exact = targetTotal * (ch.questions.length / totalBank);
        const base = Math.floor(exact);
        return { ch, count: base, remainder: exact - base };
      });

      let remaining = targetTotal - allocations.reduce((s, a) => s + a.count, 0);
      const pool = allocations.filter((a) => a.remainder > 0 && a.count < a.ch.questions.length);

      while (remaining > 0 && pool.length > 0) {
        const weightSum = pool.reduce((s, a) => s + a.remainder, 0);
        let r = Math.random() * weightSum;
        let pickedIdx = pool.length - 1;
        for (let i = 0; i < pool.length; i++) {
          r -= pool[i].remainder;
          if (r <= 0) {
            pickedIdx = i;
            break;
          }
        }
        pool[pickedIdx].count += 1;
        pool.splice(pickedIdx, 1);
        remaining -= 1;
      }

      const selected = [];
      allocations.forEach((a) => {
        if (a.count > 0) {
          selected.push(...shuffleArray(a.ch.questions).slice(0, a.count));
        }
      });

      return shuffleArray(selected).map((q, idx) => ({
        ...q,
        num: idx + 1
      }));
    }

    $('startRandomExamBtn').addEventListener('click', () => {
      const randomQs = createProportionalRandomQuestions(7);
      startExam({
        id: 'random_7',
        title: 'Đề thi thử ngẫu nhiên (7 câu theo tỷ lệ từng chương)',
        durationMinutes: 15,
        isRandom: true,
        questions: randomQs
      });
    });

    // Exam Quiz controls
    $('examBackBtn').addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn thoát bài thi thử hiện tại?')) {
        stopExamTimer();
        renderExamHome();
        showView('examHome');
      }
    });
    $('examFlagBtn').addEventListener('click', () => {
      const q = examSession.questions[examSession.index];
      if (examSession.flagged.has(q.id)) {
        examSession.flagged.delete(q.id);
      } else {
        examSession.flagged.add(q.id);
      }
      renderExamQuestion();
    });
    $('examBtnTrue').addEventListener('click', () => {
      const q = examSession.questions[examSession.index];
      examSession.answers[q.id] = true;
      renderExamQuestion();
    });
    $('examBtnFalse').addEventListener('click', () => {
      const q = examSession.questions[examSession.index];
      examSession.answers[q.id] = false;
      renderExamQuestion();
    });
    $('examPrevBtn').addEventListener('click', () => {
      if (examSession.index > 0) {
        examSession.index -= 1;
        renderExamQuestion();
      }
    });
    $('examNextBtn').addEventListener('click', () => {
      if (examSession.index < examSession.questions.length - 1) {
        examSession.index += 1;
        renderExamQuestion();
      }
    });
    $('examSubmitBtn').addEventListener('click', () => submitExam(false));
    $('examSubmitSidebarBtn').addEventListener('click', () => submitExam(false));

    // Exam Result controls
    $('retryExamBtn').addEventListener('click', () => {
      if (examSession.exam) startExam(examSession.exam);
    });
    $('backToExamListBtn').addEventListener('click', () => {
      renderExamHome();
      showView('examHome');
    });
    $('resultEssayToggleBtn').addEventListener('click', () => {
      const box = $('resultEssaySolutionBox');
      const btn = $('resultEssayToggleBtn');
      const isHidden = box.classList.toggle('hidden');
      btn.textContent = isHidden ? '👁️ Hiện đáp án & Lời giải' : '🙈 Ẩn đáp án';
      btn.classList.toggle('btn-primary', isHidden);
      btn.classList.toggle('btn-outline', !isHidden);
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const inPractice = !views.practiceQuiz.classList.contains('hidden');
      const inExam = !views.examQuiz.classList.contains('hidden');
      if (!inPractice && !inExam) return;

      const key = e.key.toLowerCase();
      if (key === '1' || key === 'd') {
        if (inPractice) handlePracticeAnswer(true);
        else {
          const q = examSession.questions[examSession.index];
          examSession.answers[q.id] = true;
          renderExamQuestion();
        }
      } else if (key === '2' || key === 's') {
        if (inPractice) handlePracticeAnswer(false);
        else {
          const q = examSession.questions[examSession.index];
          examSession.answers[q.id] = false;
          renderExamQuestion();
        }
      } else if (e.key === 'ArrowRight' || (e.key === 'Enter' && inPractice)) {
        if (inPractice) $('practiceNextBtn').click();
        else $('examNextBtn').click();
      } else if (e.key === 'ArrowLeft') {
        if (inPractice) $('practicePrevBtn').click();
        else $('examPrevBtn').click();
      }
    });
  }

  // Init
  initTheme();
  bindEvents();
  renderPracticeHome();
  showView('practiceHome');
})();
