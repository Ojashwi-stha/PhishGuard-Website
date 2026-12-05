
document.documentElement.classList.remove('no-js');

/* ---------- 1. Mobile navigation toggle ---------- */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      toggle.focus();
    }
  });
})();

/* ---------- 2. Warning Signs: reveal each clue ---------- */
(function () {
  var buttons = document.querySelectorAll('.clue-btn');
  var progress = document.querySelector('.clue-progress');
  if (!buttons.length) return;

  var seen = {};
  var template = progress ? progress.getAttribute('data-template') : '';

  function updateProgress() {
    if (!progress) return;
    var count = Object.keys(seen).length;
    progress.textContent = template
      .replace('{seen}', count)
      .replace('{total}', buttons.length);
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
      if (!open) seen[btn.id] = true;
      updateProgress();
    });
  });
  updateProgress();
})();

/* ---------- 3. Quiz: check answers, score, explain, reset ---------- */
(function () {
  var quiz = document.getElementById('phish-quiz');
  if (!quiz) return;

  var questions = quiz.querySelectorAll('.quiz-question');
  var result = document.getElementById('quiz-result');
  var resultText = document.getElementById('quiz-result-text');
  var errorBox = document.getElementById('quiz-error');
  var resetBtn = document.getElementById('quiz-reset');

  function clearMarks() {
    questions.forEach(function (q) {
      q.querySelectorAll('.option').forEach(function (o) {
        o.classList.remove('is-correct', 'is-wrong');
      });
      var fb = q.querySelector('.q-feedback');
      fb.hidden = true;
      fb.className = 'q-feedback';
    });
  }

  quiz.addEventListener('submit', function (e) {
    e.preventDefault();
    clearMarks();

    // Make sure every question has an answer first
    var unanswered = [];
    questions.forEach(function (q, i) {
      if (!q.querySelector('input:checked')) unanswered.push(i + 1);
    });
    if (unanswered.length) {
      errorBox.textContent = quiz.getAttribute('data-unanswered').replace('{list}', unanswered.join(', '));
      errorBox.hidden = false;
      var first = questions[unanswered[0] - 1].querySelector('input');
      first.focus();
      return;
    }
    errorBox.hidden = true;

    var score = 0;
    questions.forEach(function (q) {
      var correct = q.getAttribute('data-answer');
      var chosen = q.querySelector('input:checked');
      var fb = q.querySelector('.q-feedback');
      var right = chosen.value === correct;
      if (right) score++;

      chosen.closest('.option').classList.add(right ? 'is-correct' : 'is-wrong');
      q.querySelector('input[value="' + correct + '"]').closest('.option').classList.add('is-correct');

      fb.querySelector('strong').textContent = right
        ? quiz.getAttribute('data-correct-label')
        : quiz.getAttribute('data-incorrect-label');
      fb.classList.add(right ? 'correct' : 'incorrect');
      fb.hidden = false;
    });

    var message = quiz.getAttribute('data-score-template')
      .replace('{score}', score)
      .replace('{total}', questions.length);
    var tier = score === questions.length ? 'data-msg-perfect'
      : score >= Math.ceil(questions.length * 0.6) ? 'data-msg-good' : 'data-msg-try';
    resultText.textContent = message + ' ' + quiz.getAttribute(tier);
    result.hidden = false;
    result.focus();
  });

  resetBtn.addEventListener('click', function () {
    quiz.reset();
    clearMarks();
    result.hidden = true;
    errorBox.hidden = true;
    questions[0].querySelector('input').focus();
  });
})();

/* ---------- 4. Feedback form: live character counter ---------- */
(function () {
  var area = document.getElementById('comments');
  var counter = document.getElementById('comments-count');
  if (!area || !counter) return;
  var max = area.getAttribute('maxlength');
  var template = counter.getAttribute('data-template');
  function update() {
    counter.textContent = template.replace('{n}', max - area.value.length);
  }
  area.addEventListener('input', update);
  update();
})();
