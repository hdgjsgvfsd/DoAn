const questions = [
    {
        question: "Món ăn nào nổi tiếng với nước dùng trong, thơm mùi quế hồi?",
        image: "image/pho_ha_noi.jpg",
        answers: ["Bún bò Huế", "Phở Hà Nội", "Lẩu mắm", "Cơm tấm"],
        correct: 1,
        explanation: "Chính xác! Phở Hà Nội nổi bật với nước dùng thanh và thơm mùi gia vị."
    },
    {
        question: "Bánh chưng truyền thống thường được gói bằng loại lá nào?",
        image: "image/banh_chung.jpg",
        answers: ["Lá dong", "Lá chuối", "Lá sen", "Lá dừa"],
        correct: 0,
        explanation: "Đúng rồi! Bánh chưng truyền thống thường được gói bằng lá dong."
    },
    {
        question: "Món ăn nào là đặc sản nổi tiếng của Huế?",
        image: "image/bun_bo_hue.jpg",
        answers: ["Bún bò Huế", "Bún chả", "Cơm tấm", "Cao lầu"],
        correct: 0,
        explanation: "Chính xác! Bún bò Huế là món ăn tiêu biểu của cố đô Huế."
    },
    {
        question: "Cao lầu gắn liền với địa danh nào?",
        image: "image/cao_lau.jpg",
        answers: ["Đà Lạt", "Hội An", "Hà Nội", "Cần Thơ"],
        correct: 1,
        explanation: "Đúng rồi! Cao lầu là món ăn đặc trưng gắn với Hội An."
    },
    {
        question: "Món ăn nào thường có sườn nướng, bì và chả trứng?",
        image: "image/com_tam.jpg",
        answers: ["Cơm tấm", "Bánh cuốn", "Mì Quảng", "Bánh bèo"],
        correct: 0,
        explanation: "Chính xác! Cơm tấm thường được ăn cùng sườn, bì và chả trứng."
    }
];

let player = { name: "", email: "", age: 0 };
let currentQuestion = 0;
let score = 0;
let answered = false;

const playerForm = document.getElementById("playerForm");
const playerPanel = document.getElementById("playerPanel");
const quizPanel = document.getElementById("quizPanel");
const playerWelcome = document.getElementById("playerWelcome");
const questionElement = document.getElementById("quizQuestion");
const imageElement = document.getElementById("quizImage");
const optionsElement = document.getElementById("quizOptions");
const progressElement = document.getElementById("quizProgress");
const feedbackElement = document.getElementById("quizFeedback");
const nextButton = document.getElementById("nextQuestion");
const restartButton = document.getElementById("restartQuiz");
const scoreElement = document.getElementById("quizScore");
const liveScoreElement = document.getElementById("liveScore");

function clearErrors() {
    document.getElementById("playerNameError").textContent = "";
    document.getElementById("playerEmailError").textContent = "";
    document.getElementById("playerAgeError").textContent = "";
}

function validatePlayer() {
    clearErrors();

    const name = document.getElementById("playerName").value.trim();
    const email = document.getElementById("playerEmail").value.trim();
    const age = Number(document.getElementById("playerAge").value);
    let valid = true;

    if (name.length < 5) {
        document.getElementById("playerNameError").textContent = "Họ tên phải có ít nhất 5 ký tự.";
        valid = false;
    }

    if (!/^[\w.-]+@gmail\.com$/i.test(email)) {
        document.getElementById("playerEmailError").textContent = "Vui lòng nhập địa chỉ Gmail hợp lệ (ví dụ: ten@gmail.com).";
        valid = false;
    }

    if (!Number.isInteger(age) || age < 1 || age > 120) {
        document.getElementById("playerAgeError").textContent = "Vui lòng nhập tuổi hợp lệ từ 1 đến 120.";
        valid = false;
    }

    return valid;
}

playerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validatePlayer()) return;

    player.name = document.getElementById("playerName").value.trim();
    player.email = document.getElementById("playerEmail").value.trim();
    player.age = Number(document.getElementById("playerAge").value);

    playerWelcome.textContent = `Xin chào ${player.name}! Chúc bạn hoàn thành thử thách thật tốt.`;
    playerPanel.hidden = true;
    quizPanel.hidden = false;
    startQuiz();
    quizPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

playerForm.addEventListener("reset", function () {
    setTimeout(clearErrors, 0);
});

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    answered = false;

    progressElement.textContent = `Câu ${currentQuestion + 1} / ${questions.length}`;
    liveScoreElement.textContent = `Điểm: ${score}`;
    questionElement.textContent = question.question;
    imageElement.src = question.image;
    imageElement.alt = "Hình minh họa món ăn trong câu hỏi";
    optionsElement.innerHTML = "";

    question.answers.forEach(function (answer, index) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz-option";
        button.textContent = String.fromCharCode(65 + index) + ". " + answer;
        button.addEventListener("click", function () {
            checkAnswer(index, button);
        });
        optionsElement.appendChild(button);
    });

    feedbackElement.textContent = "Hãy chọn một đáp án bạn cho là đúng.";
    nextButton.disabled = true;
    nextButton.hidden = false;
    nextButton.textContent = currentQuestion === questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo";
    scoreElement.textContent = "";
    restartButton.hidden = true;
}

function checkAnswer(selectedAnswer, selectedButton) {
    if (answered) return;

    answered = true;
    const question = questions[currentQuestion];
    const buttons = optionsElement.querySelectorAll(".quiz-option");

    buttons.forEach(function (button, index) {
        button.disabled = true;
        if (index === question.correct) button.classList.add("correct");
    });

    if (selectedAnswer === question.correct) {
        score++;
        feedbackElement.textContent = question.explanation;
    } else {
        selectedButton.classList.add("wrong");
        feedbackElement.textContent = "Chưa chính xác. Đáp án đúng là: " + question.answers[question.correct] + ".";
    }

    liveScoreElement.textContent = `Điểm: ${score}`;
    nextButton.disabled = false;
}

function showResult() {
    questionElement.textContent = `Hoàn thành rồi, ${player.name}!`;
    imageElement.src = "image/mon_an_noi_tieng.jpg";
    imageElement.alt = "Các món ăn Việt Nam";
    optionsElement.innerHTML = "";
    feedbackElement.textContent = score === questions.length
        ? "Xuất sắc! Bạn am hiểu ẩm thực Việt Nam đấy."
        : "Cảm ơn bạn đã tham gia. Hãy khám phá thêm các món ăn ở những trang trước nhé!";
    progressElement.textContent = "Đã hoàn thành";
    nextButton.hidden = true;
    scoreElement.textContent = `Kết quả của ${player.name}: ${score} / ${questions.length} câu đúng.`;
    restartButton.hidden = false;
}

nextButton.addEventListener("click", function () {
    if (!answered) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

restartButton.addEventListener("click", startQuiz);
