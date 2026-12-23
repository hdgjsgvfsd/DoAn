const form = document.getElementById("quizForm");
const resultBox = document.getElementById("resultBox");
const result = document.getElementById("result");

const answers = {
    q1: "Miền Bắc",
    q2: "Huế",
    q3: "Tết Nguyên đán",
    q4: "Bột gạo",
    q5: "Miền Nam"
};

function clearErrors() {
    document.querySelectorAll(".error-message").forEach(item => {
        item.textContent = "";
    });
}

function updateProgress() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value;
    const answered = Object.keys(answers).filter(question => {
        return document.querySelector(`input[name="${question}"]:checked`);
    }).length;
    const completed = [name, email, age].filter(value => value !== "").length + answered;
    const percent = Math.round(completed / 8 * 100);

    document.getElementById("progressBar").style.width = percent + "%";
    document.getElementById("progressText").textContent = percent + "%";
}

form.addEventListener("input", updateProgress);
form.addEventListener("change", updateProgress);

form.addEventListener("submit", event => {
    event.preventDefault();
    clearErrors();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value;
    let valid = true;

    if (name.length < 2) {
        document.getElementById("nameError").textContent = "Vui lòng nhập họ và tên.";
        valid = false;
    }

    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
        document.getElementById("emailError").textContent = "Vui lòng nhập địa chỉ Gmail hợp lệ.";
        valid = false;
    }

    if (!age) {
        document.getElementById("ageError").textContent = "Vui lòng chọn độ tuổi.";
        valid = false;
    }

    Object.keys(answers).forEach(question => {
        if (!document.querySelector(`input[name="${question}"]:checked`)) {
            document.getElementById(question + "Error").textContent = "Bạn chưa chọn đáp án.";
            valid = false;
        }
    });

    if (!valid) {
        document.querySelector(".error-message:not(:empty)").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
        return;
    }

    let score = 0;
    let details = "";

    Object.keys(answers).forEach((question, index) => {
        const selected = document.querySelector(`input[name="${question}"]:checked`).value;
        const correct = selected === answers[question];

        if (correct) score++;

        details += `<p>Câu ${index + 1}: ${correct ? "Chính xác" : "Chưa chính xác"}. Đáp án đúng: ${answers[question]}.</p>`;
    });

    document.getElementById("resultTitle").textContent = "Cảm ơn " + name + " đã tham gia!";
    document.getElementById("scoreText").textContent = `Bạn trả lời đúng ${score}/5 câu hỏi.`;
    result.innerHTML = details;
    resultBox.hidden = false;
    resultBox.scrollIntoView({ behavior: "smooth", block: "start" });
});

form.addEventListener("reset", () => {
    setTimeout(() => {
        clearErrors();
        resultBox.hidden = true;
        result.innerHTML = "";
        updateProgress();
    }, 0);
});

updateProgress();
