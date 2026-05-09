// ============================================================
// APP.JS - Logic chính của ứng dụng thi Tiếng Việt lớp 1
// ============================================================

// ---- STATE MANAGEMENT ----
const AppState = {
  screen: 'home',        // home | library | exam | result | history
  student: null,         // { name, class, school }
  currentExam: null,     // exam object đang thi
  currentQuestion: 0,    // index câu hỏi hiện tại
  answers: [],           // mảng đáp án của học sinh
  timeLeft: 0,           // thời gian còn lại (giây)
  timerInterval: null,   // ID của setInterval
  startTime: null,       // thời điểm bắt đầu thi
  examResults: [],       // lịch sử kết quả
};

// ---- KHỞI TẠO ----
document.addEventListener('DOMContentLoaded', () => {
  loadHistory();
  renderHome();
  setupEventListeners();
});

function setupEventListeners() {
  // Form nhập thông tin học sinh
  document.getElementById('student-form').addEventListener('submit', handleStudentFormSubmit);

  // Nút điều hướng
  document.getElementById('btn-library').addEventListener('click', () => showLibrary());
  document.getElementById('btn-history').addEventListener('click', () => showHistory());
  document.getElementById('btn-back-home').addEventListener('click', () => goHome());
  document.getElementById('btn-back-home-2').addEventListener('click', () => goHome());
  document.getElementById('btn-back-library').addEventListener('click', () => showLibrary());

  // Nút trong khi thi
  document.getElementById('btn-prev').addEventListener('click', prevQuestion);
  document.getElementById('btn-next').addEventListener('click', nextQuestion);
  document.getElementById('btn-submit-exam').addEventListener('click', confirmSubmit);

  // Modal xác nhận nộp bài
  document.getElementById('btn-confirm-submit').addEventListener('click', submitExam);
  document.getElementById('btn-cancel-submit').addEventListener('click', closeModal);

  // Kết quả
  document.getElementById('btn-retry').addEventListener('click', retryExam);
  document.getElementById('btn-new-exam').addEventListener('click', showLibrary);
  document.getElementById('btn-go-home').addEventListener('click', goHome);

  // Đóng modal khi click ngoài
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
}

// ---- SCREENS ----

function showScreen(screenName) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`screen-${screenName}`);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }
  AppState.screen = screenName;
}

function renderHome() {
  showScreen('home');
  updateStudentDisplay();
}

function goHome() {
  if (AppState.timerInterval) {
    clearInterval(AppState.timerInterval);
    AppState.timerInterval = null;
  }
  showScreen('home');
  updateStudentDisplay();
}

function updateStudentDisplay() {
  const infoEl = document.getElementById('current-student-info');
  if (AppState.student) {
    infoEl.innerHTML = `
      <div class="student-badge">
        <span class="student-avatar">👦</span>
        <div>
          <strong>${AppState.student.name}</strong>
          <small>Lớp ${AppState.student.class} – ${AppState.student.school}</small>
        </div>
        <button class="btn-change-student" onclick="clearStudent()">Đổi</button>
      </div>`;
  } else {
    infoEl.innerHTML = '';
  }
}

// ---- XỬ LÝ FORM HỌC SINH ----

function handleStudentFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('input-name').value.trim();
  const cls = document.getElementById('input-class').value.trim();
  const school = document.getElementById('input-school').value.trim();

  if (!name) { showToast('Vui lòng nhập họ và tên!', 'error'); return; }
  if (!cls) { showToast('Vui lòng nhập lớp!', 'error'); return; }
  if (!school) { showToast('Vui lòng nhập trường!', 'error'); return; }

  AppState.student = { name, class: cls, school };
  showToast(`Chào mừng ${name}! 🎉`, 'success');
  updateStudentDisplay();

  // Ẩn form, hiện nút chọn đề
  document.getElementById('student-form-section').classList.add('hidden');
  document.getElementById('action-buttons').classList.remove('hidden');
  document.getElementById('btn-library').focus();
}

function clearStudent() {
  AppState.student = null;
  document.getElementById('student-form-section').classList.remove('hidden');
  document.getElementById('action-buttons').classList.add('hidden');
  document.getElementById('input-name').value = '';
  document.getElementById('input-class').value = '';
  document.getElementById('input-school').value = '';
  updateStudentDisplay();
}

// ---- THƯ VIỆN ĐỀ THI ----

function showLibrary() {
  if (!AppState.student) {
    showToast('Vui lòng nhập thông tin học sinh trước!', 'warning');
    return;
  }
  showScreen('library');
  renderExamCards();
}

function renderExamCards() {
  const container = document.getElementById('exam-cards');
  container.innerHTML = '';

  EXAM_LIST.forEach(exam => {
    const card = document.createElement('div');
    card.className = 'exam-card';
    card.innerHTML = `
      <div class="exam-card-icon">${exam.icon}</div>
      <div class="exam-card-body">
        <h3 class="exam-card-title">${exam.title}</h3>
        <p class="exam-card-desc">${exam.description}</p>
        <div class="exam-card-meta">
          <span class="badge badge-${exam.diffClass}">${exam.difficulty}</span>
          <span class="meta-item">⏱ ${exam.time} phút</span>
          <span class="meta-item">📋 ${exam.questionCount} câu</span>
          <span class="meta-item">💯 10 điểm</span>
        </div>
      </div>
      <button class="btn-start-exam" onclick="startExam('${exam.id}')">
        Bắt đầu thi ▶
      </button>`;
    container.appendChild(card);
  });
}

// ---- BẮT ĐẦU THI ----

function startExam(examId) {
  const exam = EXAM_BANK[examId];
  if (!exam) { showToast('Không tìm thấy đề thi!', 'error'); return; }

  AppState.currentExam = exam;
  AppState.currentQuestion = 0;
  AppState.answers = new Array(exam.questions.length).fill(null);
  AppState.timeLeft = exam.time * 60;
  AppState.startTime = new Date();

  showScreen('exam');
  renderExamHeader();
  renderQuestion();
  startTimer();
}

function renderExamHeader() {
  const exam = AppState.currentExam;
  document.getElementById('exam-title').textContent = exam.title;
  document.getElementById('exam-student-name').textContent = AppState.student.name;
}

function renderQuestion() {
  const exam = AppState.currentExam;
  const qIndex = AppState.currentQuestion;
  const q = exam.questions[qIndex];
  const total = exam.questions.length;

  // Progress bar
  const answeredCount = AppState.answers.filter(a => a !== null).length;
  const progress = ((qIndex + 1) / total) * 100;
  document.getElementById('progress-bar').style.width = `${progress}%`;
  document.getElementById('progress-text').textContent = `Câu ${qIndex + 1}/${total} | Đã trả lời: ${answeredCount}/${total}`;

  // Part label
  const partLabel = document.getElementById('question-part');
  partLabel.textContent = q.part;
  partLabel.style.background = q.partColor + '22';
  partLabel.style.color = q.partColor;
  partLabel.style.borderColor = q.partColor;

  // Số thứ tự câu
  document.getElementById('question-number').textContent = `Câu ${qIndex + 1}`;
  document.getElementById('question-score').textContent = `${q.score} điểm`;

  // Nội dung câu hỏi
  const questionText = document.getElementById('question-text');
  questionText.innerHTML = formatQuestion(q.question);

  // Đáp án
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    if (AppState.answers[qIndex] === idx) btn.classList.add('selected');
    btn.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + idx)}</span><span class="option-text">${opt}</span>`;
    btn.addEventListener('click', () => selectAnswer(idx));
    optionsContainer.appendChild(btn);
  });

  // Navigation dots
  renderNavDots();

  // Nút điều hướng
  document.getElementById('btn-prev').disabled = qIndex === 0;
  document.getElementById('btn-next').style.display = qIndex < total - 1 ? 'inline-flex' : 'none';
  document.getElementById('btn-submit-exam').style.display = qIndex === total - 1 ? 'inline-flex' : 'none';
}

function formatQuestion(text) {
  // Chuyển xuống dòng thành <br>, định dạng đoạn văn trích dẫn
  return text
    .replace(/\n\n/g, '</p><p class="quote-block">')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>')
    .replace(/<p class="quote-block">([\s\S]*?)<\/p>/g, (match, content) => {
      // Nếu đoạn trích dẫn nằm giữa "..." thì bọc trong blockquote
      return `<blockquote class="passage-quote">${content}</blockquote>`;
    });
}

function renderNavDots() {
  const container = document.getElementById('nav-dots');
  container.innerHTML = '';
  const exam = AppState.currentExam;
  exam.questions.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.className = 'nav-dot';
    if (idx === AppState.currentQuestion) dot.classList.add('current');
    if (AppState.answers[idx] !== null) dot.classList.add('answered');
    dot.title = `Câu ${idx + 1}`;
    dot.textContent = idx + 1;
    dot.addEventListener('click', () => jumpToQuestion(idx));
    container.appendChild(dot);
  });
}

function selectAnswer(optionIndex) {
  AppState.answers[AppState.currentQuestion] = optionIndex;

  // Cập nhật UI options
  document.querySelectorAll('.option-btn').forEach((btn, idx) => {
    btn.classList.toggle('selected', idx === optionIndex);
  });

  // Cập nhật nav dot
  renderNavDots();

  // Tự động chuyển câu tiếp theo sau 0.5s
  const total = AppState.currentExam.questions.length;
  if (AppState.currentQuestion < total - 1) {
    setTimeout(() => {
      if (AppState.answers[AppState.currentQuestion] !== null) {
        nextQuestion();
      }
    }, 500);
  }
}

function jumpToQuestion(index) {
  AppState.currentQuestion = index;
  renderQuestion();
}

function prevQuestion() {
  if (AppState.currentQuestion > 0) {
    AppState.currentQuestion--;
    renderQuestion();
  }
}

function nextQuestion() {
  const total = AppState.currentExam.questions.length;
  if (AppState.currentQuestion < total - 1) {
    AppState.currentQuestion++;
    renderQuestion();
  }
}

// ---- TIMER ----

function startTimer() {
  clearInterval(AppState.timerInterval);
  updateTimerDisplay();

  AppState.timerInterval = setInterval(() => {
    AppState.timeLeft--;
    updateTimerDisplay();

    if (AppState.timeLeft <= 60) {
      document.getElementById('timer-display').classList.add('warning');
    }
    if (AppState.timeLeft <= 0) {
      clearInterval(AppState.timerInterval);
      showToast('⏰ Hết giờ! Bài thi sẽ được nộp tự động.', 'warning');
      setTimeout(() => submitExam(), 1500);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(AppState.timeLeft / 60);
  const secs = AppState.timeLeft % 60;
  document.getElementById('timer-display').textContent =
    `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// ---- NỘP BÀI ----

function confirmSubmit() {
  const total = AppState.currentExam.questions.length;
  const answered = AppState.answers.filter(a => a !== null).length;
  const unanswered = total - answered;

  document.getElementById('modal-answered').textContent = answered;
  document.getElementById('modal-unanswered').textContent = unanswered;
  document.getElementById('modal-total').textContent = total;

  openModal('modal-submit-confirm');
}

function submitExam() {
  clearInterval(AppState.timerInterval);
  AppState.timerInterval = null;
  closeModal();

  const exam = AppState.currentExam;
  const answers = AppState.answers;
  const endTime = new Date();
  const elapsed = Math.round((endTime - AppState.startTime) / 1000);

  // Chấm điểm
  let totalScore = 0;
  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  const details = [];

  exam.questions.forEach((q, idx) => {
    const userAnswer = answers[idx];
    const isCorrect = userAnswer === q.answer;
    const isSkipped = userAnswer === null;

    if (isSkipped) skipped++;
    else if (isCorrect) { correct++; totalScore += q.score; }
    else wrong++;

    details.push({
      questionIndex: idx,
      question: q,
      userAnswer,
      isCorrect,
      isSkipped
    });
  });

  // Xếp loại
  const grade = getGrade(totalScore);

  // Lưu kết quả
  const result = {
    id: Date.now(),
    student: { ...AppState.student },
    examId: exam.id,
    examTitle: exam.title,
    score: totalScore,
    totalScore: exam.totalScore,
    correct,
    wrong,
    skipped,
    grade: grade.label,
    gradeClass: grade.class,
    gradeIcon: grade.icon,
    elapsed,
    date: new Date().toLocaleDateString('vi-VN'),
    time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    details
  };

  AppState.examResults.unshift(result);
  saveHistory();
  showResult(result);
}

function getGrade(score) {
  if (score >= 9) return { label: 'Hoàn thành xuất sắc', class: 'grade-excellent', icon: '🥇' };
  if (score >= 7) return { label: 'Hoàn thành tốt', class: 'grade-good', icon: '🥈' };
  if (score >= 5) return { label: 'Hoàn thành', class: 'grade-pass', icon: '🥉' };
  return { label: 'Chưa hoàn thành', class: 'grade-fail', icon: '📚' };
}

// ---- KẾT QUẢ ----

function showResult(result) {
  showScreen('result');

  // Thông tin cơ bản
  document.getElementById('result-student-name').textContent = result.student.name;
  document.getElementById('result-class').textContent = result.student.class;
  document.getElementById('result-school').textContent = result.student.school;
  document.getElementById('result-exam-title').textContent = result.examTitle;
  document.getElementById('result-date').textContent = `${result.date} lúc ${result.time}`;

  // Điểm số
  const scoreEl = document.getElementById('result-score');
  scoreEl.textContent = result.score.toFixed(1);
  scoreEl.className = `score-number ${result.gradeClass}`;

  document.getElementById('result-total').textContent = result.totalScore;
  document.getElementById('result-grade-icon').textContent = result.gradeIcon;
  document.getElementById('result-grade-text').textContent = result.grade;
  document.getElementById('result-grade-badge').className = `grade-badge ${result.gradeClass}`;

  // Thống kê
  document.getElementById('stat-correct').textContent = result.correct;
  document.getElementById('stat-wrong').textContent = result.wrong;
  document.getElementById('stat-skipped').textContent = result.skipped;
  const mins = Math.floor(result.elapsed / 60);
  const secs = result.elapsed % 60;
  document.getElementById('stat-time').textContent = `${mins}p ${secs}s`;

  // Vòng tròn điểm
  const percentage = (result.score / result.totalScore) * 100;
  const circle = document.getElementById('score-circle-progress');
  const circumference = 2 * Math.PI * 54;
  setTimeout(() => {
    circle.style.strokeDashoffset = circumference - (percentage / 100) * circumference;
  }, 300);

  // Chi tiết từng câu
  renderResultDetails(result.details);

  // Nhận xét
  renderComment(result);
}

function renderResultDetails(details) {
  const container = document.getElementById('result-details');
  container.innerHTML = '';

  // Nhóm theo phần
  const parts = {};
  details.forEach(d => {
    const partName = d.question.part;
    if (!parts[partName]) parts[partName] = { color: d.question.partColor, items: [] };
    parts[partName].items.push(d);
  });

  Object.entries(parts).forEach(([partName, partData]) => {
    const partSection = document.createElement('div');
    partSection.className = 'result-part';

    const partCorrect = partData.items.filter(i => i.isCorrect).length;
    const partTotal = partData.items.length;

    partSection.innerHTML = `
      <div class="result-part-header" style="border-left-color:${partData.color}">
        <span>${partName}</span>
        <span class="part-score">${partCorrect}/${partTotal} câu đúng</span>
      </div>`;

    partData.items.forEach(d => {
      const item = document.createElement('div');
      item.className = `result-item ${d.isCorrect ? 'correct' : d.isSkipped ? 'skipped' : 'wrong'}`;

      const statusIcon = d.isCorrect ? '✅' : d.isSkipped ? '⬜' : '❌';
      const questionShort = d.question.question.split('\n')[0].substring(0, 80) + (d.question.question.length > 80 ? '...' : '');

      item.innerHTML = `
        <div class="result-item-header">
          <span class="result-status">${statusIcon}</span>
          <span class="result-q-num">Câu ${d.questionIndex + 1}</span>
          <span class="result-q-text">${questionShort}</span>
        </div>
        <div class="result-item-answers">
          <div class="answer-row ${d.isCorrect ? 'correct-answer' : d.isSkipped ? '' : 'wrong-answer'}">
            <span>Bạn chọn: </span>
            <strong>${d.userAnswer !== null ? String.fromCharCode(65 + d.userAnswer) + '. ' + d.question.options[d.userAnswer] : 'Chưa trả lời'}</strong>
          </div>
          ${!d.isCorrect ? `
          <div class="answer-row correct-answer">
            <span>Đáp án đúng: </span>
            <strong>${String.fromCharCode(65 + d.question.answer)}. ${d.question.options[d.question.answer]}</strong>
          </div>
          <div class="explanation-row">
            <span>💡 ${d.question.explanation}</span>
          </div>` : ''}
        </div>`;
      partSection.appendChild(item);
    });

    container.appendChild(partSection);
  });
}

function renderComment(result) {
  const el = document.getElementById('result-comment');
  let msg = '';
  if (result.score >= 9) {
    msg = `🌟 Tuyệt vời! <strong>${result.student.name}</strong> đã làm rất xuất sắc! Bạn nắm vững kiến thức Tiếng Việt lớp 1 rất tốt. Tiếp tục phát huy nhé! 🎉`;
  } else if (result.score >= 7) {
    msg = `👏 Giỏi lắm! <strong>${result.student.name}</strong> đã hoàn thành bài thi tốt! Hãy xem lại các câu sai để học thêm nhé!`;
  } else if (result.score >= 5) {
    msg = `📖 Cố lên! <strong>${result.student.name}</strong> đã hoàn thành bài thi. Hãy ôn luyện thêm phần chính tả và đọc hiểu để cải thiện điểm số nhé!`;
  } else {
    msg = `💪 Đừng nản chí! <strong>${result.student.name}</strong> hãy ôn luyện lại bài và thử sức lần nữa nhé! Cô/thầy tin bạn sẽ làm tốt hơn! 📚`;
  }
  el.innerHTML = msg;
}

function retryExam() {
  if (AppState.currentExam) {
    startExam(AppState.currentExam.id);
  }
}

// ---- LỊCH SỬ ----

function showHistory() {
  showScreen('history');
  renderHistory();
}

function renderHistory() {
  const container = document.getElementById('history-list');
  const results = AppState.examResults;

  if (results.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📋</div>
        <p>Chưa có lịch sử làm bài</p>
        <button class="btn btn-primary" onclick="showLibrary()">Vào thi ngay!</button>
      </div>`;
    return;
  }

  container.innerHTML = results.map((r, i) => `
    <div class="history-card ${r.gradeClass}">
      <div class="history-rank">${i + 1}</div>
      <div class="history-body">
        <div class="history-header">
          <strong>${r.student.name}</strong>
          <span class="history-date">${r.date} ${r.time}</span>
        </div>
        <div class="history-exam">${r.examTitle}</div>
        <div class="history-meta">
          <span>Lớp ${r.student.class} – ${r.student.school}</span>
          <span>✅ ${r.correct} đúng / ❌ ${r.wrong} sai</span>
        </div>
      </div>
      <div class="history-score-badge ${r.gradeClass}">
        <span class="history-score">${r.score.toFixed(1)}</span>
        <span class="history-grade-icon">${r.gradeIcon}</span>
        <span class="history-grade">${r.grade}</span>
      </div>
    </div>`).join('');
}

function clearHistory() {
  if (confirm('Bạn có chắc muốn xóa toàn bộ lịch sử?')) {
    AppState.examResults = [];
    saveHistory();
    renderHistory();
    showToast('Đã xóa lịch sử!', 'success');
  }
}

// ---- LƯU / TẢI LỊCH SỬ ----

function saveHistory() {
  try {
    localStorage.setItem('tv1_exam_results', JSON.stringify(AppState.examResults));
  } catch (e) {}
}

function loadHistory() {
  try {
    const data = localStorage.getItem('tv1_exam_results');
    if (data) AppState.examResults = JSON.parse(data);
  } catch (e) {
    AppState.examResults = [];
  }
}

// ---- MODAL ----

function openModal(modalId) {
  document.getElementById('modal-overlay').classList.add('active');
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
  document.getElementById(modalId).classList.add('active');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

// ---- TOAST ----

function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || ''}</span> <span>${msg}</span>`;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// ---- IN / XUẤT KẾT QUẢ ----
function printResult() {
  window.print();
}
