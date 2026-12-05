
const questions = [
	{
		text: "1. What is the main goal of a phishing message?",
		choices: [
			"To speed up your browser",
			"To trick you into sharing passwords, codes, or personal info",
			"To install official system updates",
			"To organize your inbox folders"
		],
		answer: 1,
		why: "Phishing uses fake messages to trick people into giving away sensitive information."
	},
	{
		text: "2. Which message shows a classic urgency red flag?",
		choices: [
			"A monthly newsletter you signed up for",
			"A normal calendar reminder from a friend",
			"\"Your account will be deleted in 10 minutes!\"",
			"A receipt for an order you just placed"
		],
		answer: 2,
		why: "Scammers often use tight countdowns to push you into acting before checking details."
	},
	{
		text: "3. What is a safer way to check an unexpected account warning?",
		choices: [
			"Open your saved bookmark or official website directly",
			"Click the shortest link inside the message",
			"Reply with your login details to confirm",
			"Forward the warning to a random chat"
		],
		answer: 0,
		why: "Going straight to a trusted bookmark or official site helps avoid look-alike links."
	},
	{
		text: "4. What should you do if an email asks you to reply with your password?",
		choices: [
			"Reply right away if the message sounds polite",
			"Share only the first half of your password",
			"Send your password if the logo looks right",
			"Do not send it—real support teams do not ask for passwords by email"
		],
		answer: 3,
		why: "Legitimate organizations do not ask you to email or reply with your password."
	},
	{
		text: "5. How can you spot a spoofed sender address?",
		choices: [
			"Trust only the friendly display name",
			"Check the actual sender email address or domain carefully",
			"Ignore the sender line completely",
			"Assume any urgent tone means it is official"
		],
		answer: 1,
		why: "A display name can look familiar while the real sender address comes from a different domain."
	}
];

let currentIndex = 0;
let score = 0;
let answered = false;

const quizSection = document.getElementById("quizSection");
const resultsSection = document.getElementById("resultsSection");
const progress = document.getElementById("progress");
const questionText = document.getElementById("questionText");
const choicesDiv = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const scoreText = document.getElementById("scoreText");
const gradeText = document.getElementById("gradeText");
const resultsHeading = document.getElementById("resultsHeading");
const restartBtn = document.getElementById("restartBtn");

function showQuestion() {
	const q = questions[currentIndex];
	answered = false;
	progress.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
	questionText.textContent = q.text;
	feedback.textContent = "";
	choicesDiv.textContent = "";
	nextBtn.hidden = true;

	for (let i = 0; i < q.choices.length; i++) {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.classList.add("choice");
		btn.textContent = q.choices[i];
		btn.addEventListener("click", function () {
			checkAnswer(i);
		});
		choicesDiv.appendChild(btn);
	}
	questionText.focus();
}

function checkAnswer(chosenIndex) {
	if (answered) {
		return;
	}
	answered = true;
	const q = questions[currentIndex];
	const buttons = choicesDiv.querySelectorAll("button");

	for (const b of buttons) {
		b.disabled = true;
	}

	if (chosenIndex === q.answer) {
		score = score + 1;
		buttons[chosenIndex].classList.add("correct");
		feedback.textContent = `Correct! ${q.why}`;
	} else {
		buttons[chosenIndex].classList.add("incorrect");
		buttons[q.answer].classList.add("correct");
		feedback.textContent = `Not quite. The right answer is "${q.choices[q.answer]}." ${q.why}`;
	}

	if (currentIndex === questions.length - 1) {
		nextBtn.textContent = "See results";
	} else {
		nextBtn.textContent = "Next question";
	}
	nextBtn.hidden = false;
	nextBtn.focus();
}

function getGrade(correct, total) {
	const percentage = (correct / total) * 100;

	if (percentage >= 80) {
		return "Phish Guard pro! Great eye for sneaky clues.";
	} else if (percentage >= 60) {
		return "Nice work! You spotted most of the warning signs.";
	} else {
		return "Good start! Review the clues and try again.";
	}
}

function showResults() {
	quizSection.hidden = true;
	resultsSection.hidden = false;
	scoreText.textContent = `You scored ${score} out of ${questions.length}.`;
	gradeText.textContent = getGrade(score, questions.length);
	resultsHeading.focus();
}

function goNext() {
	if (currentIndex < questions.length - 1) {
		currentIndex = currentIndex + 1;
		showQuestion();
	} else {
		showResults();
	}
}

function restartQuiz() {
	currentIndex = 0;
	score = 0;
	answered = false;

	resultsSection.hidden = true;
	quizSection.hidden = false;
	showQuestion();
}

nextBtn.addEventListener("click", goNext);
restartBtn.addEventListener("click", restartQuiz);

showQuestion();