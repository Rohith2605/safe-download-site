function renderQuiz(quiz, mountId) {
    const root = document.getElementById(mountId);
    root.classList.add('quiz');
    root.innerHTML = `
        <div class="card-box">
            <div class="counter" id="count"></div>
            <div class="progress"><div id="progbar"></div></div>
            <div class="qtext" id="qtext"></div>
            <div id="choices" class="choices"></div>
            <div class="feedback" id="feedback"></div>
            <div class="controls">
                <a href="#" class="button" id="nextBtn">Next</a>
                <a href="#" class="button" id="submitBtn" style="display:none">Submit</a>
            </div>
        </div>
        <div class="card-box" id="resultCard" style="display:none"></div>
    `;

    const qtext = root.querySelector('#qtext'),
        choicesDiv = root.querySelector('#choices'),
        feedback = root.querySelector('#feedback'),
        nextBtn = root.querySelector('#nextBtn'),
        submitBtn = root.querySelector('#submitBtn'),
        prog = root.querySelector('#progbar'),
        count = root.querySelector('#count'),
        resultCard = root.querySelector('#resultCard');

    let idx = 0,
        score = 0,
        answered = false;

    function draw() {
        const q = quiz[idx];
        qtext.textContent = q.q;
        feedback.textContent = '';
        answered = false;

        choicesDiv.innerHTML = q.choices
            .map((c, i) =>
                `<div class="choice" tabindex="0" data-i="${i}">
                    <div class="ix">${i + 1}</div>
                    <div>${c}</div>
                </div>`
            )
            .join('');

        prog.style.width = Math.round(idx / quiz.length * 100) + '%';
        count.textContent = `Question ${idx + 1} of ${quiz.length}`;
        nextBtn.style.display = idx < quiz.length - 1 ? 'inline-block' : 'none';
        submitBtn.style.display = idx === quiz.length - 1 ? 'inline-block' : 'none';
    }

    function answer(pick) {
        if (answered) return;

        const q = quiz[idx];
        const nodes = choicesDiv.querySelectorAll('.choice');

        nodes.forEach((n, i) => {
            if (i === q.a) n.classList.add('correct');
            if (i === pick && pick !== q.a) n.classList.add('wrong');
        });

        feedback.textContent = pick === q.a
            ? `✅ Correct — ${q.e}`
            : `❌ Incorrect — ${q.e}`;

        if (pick === q.a) score++;

        answered = true;
    }

    choicesDiv.addEventListener('click', (e) => {
        const ch = e.target.closest('.choice');
        if (!ch) return;
        answer(Number(ch.getAttribute('data-i')));
    });

    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (!answered) return;
        idx++;
        draw();
    });

    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (!answered) return;

        const pct = Math.round((score / quiz.length) * 100);
        resultCard.style.display = 'block';
        resultCard.innerHTML = `
            <h3>Your Score: ${pct}%</h3>
            <p>Correct: ${score} / ${quiz.length}</p>
            <div class="controls">
                <a class="button" href="#" onclick="location.reload();return false;">Try Again</a>
                <a class="button" href="../lessons.html">Back to Lessons</a>
            </div>
        `;
    });

    draw();
}
