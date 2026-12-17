// Shared interactions for the Mimi scrapbook.
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("show");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Mark the current page in the navigation
  const currentPage = document.body.dataset.page;
  document.querySelectorAll(".site-nav a").forEach(link => {
    if (link.getAttribute("href") === `${currentPage === "home" ? "index" : currentPage}.html`) {
      link.classList.add("active");
    }
  });

  // Opening letter on the home page
  const envelope = document.getElementById("envelope");
  const openLetter = document.getElementById("open-letter");
  const letterReveal = document.getElementById("letter-reveal");
  const openEnvelope = () => {
    if (!envelope || !letterReveal || !openLetter) return;
    envelope.classList.add("open");
    openLetter.disabled = true;
    openLetter.textContent = "Opening your letter… ♡";
    window.setTimeout(() => {
      letterReveal.hidden = false;
      openLetter.hidden = true;
      letterReveal.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 850);
  };
  if (openLetter) openLetter.addEventListener("click", openEnvelope);
  if (envelope) {
    envelope.addEventListener("click", openEnvelope);
    envelope.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openEnvelope();
      }
    });
  }

  // Click-to-open love notes
  const modal = document.getElementById("note-modal");
  const noteText = document.getElementById("note-text");
  if (modal && noteText) {
    document.querySelectorAll(".reason-card").forEach(card => {
      card.addEventListener("click", () => {
        noteText.textContent = card.dataset.note;
        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");
      });
    });
    const closeModal = () => {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
    };
    modal.querySelector(".modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
  }

  // Light, playful quiz. Edit the questions/options in this array to make it personal.
  const quizQuestions = [
    {
      question: "What is your official title around here?",
      options: ["The princess", "The boss", "The favourite person"],
      response: "All three. The committee has reviewed your application and approved it."
    },
    {
      question: "What is the best kind of notification?",
      options: ["A message from you", "A message from me", "A message from us being silly"],
      response: "Correct answer: any notification that means we get to talk."
    },
    {
      question: "What is the plan for the future?",
      options: ["Make more memories", "Laugh at terrible jokes", "All of the above"],
      response: "All of the above, with unlimited bonus hugs when we finally meet."
    }
  ];
  let quizIndex = 0;
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextButton = document.getElementById("quiz-next");
  const countEl = document.getElementById("question-count");
  const progressFill = document.getElementById("quiz-progress-fill");

  function renderQuestion() {
    if (!questionEl || !optionsEl) return;
    const item = quizQuestions[quizIndex];
    questionEl.textContent = item.question;
    countEl.textContent = `QUESTION ${quizIndex + 1} OF ${quizQuestions.length}`;
    progressFill.style.width = `${((quizIndex + 1) / quizQuestions.length) * 100}%`;
    feedbackEl.textContent = "";
    nextButton.hidden = true;
    nextButton.textContent = quizIndex === quizQuestions.length - 1 ? "See you at the end ♡" : "Next question →";
    optionsEl.innerHTML = "";
    item.options.forEach(option => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.textContent = option;
      button.addEventListener("click", () => {
        optionsEl.querySelectorAll("button").forEach(choice => {
          choice.disabled = true;
          if (choice === button) choice.classList.add("selected");
        });
        feedbackEl.textContent = item.response;
        nextButton.hidden = false;
      });
      optionsEl.appendChild(button);
    });
  }
  if (questionEl) {
    renderQuestion();
    nextButton.addEventListener("click", () => {
      if (quizIndex < quizQuestions.length - 1) {
        quizIndex += 1;
        renderQuestion();
      } else {
        questionEl.textContent = "Quiz complete! ♡";
        optionsEl.innerHTML = "";
        feedbackEl.textContent = "Your score: 100% adorable. No further questions.";
        nextButton.hidden = true;
        countEl.textContent = "OFFICIALLY FINISHED";
        progressFill.style.width = "100%";
      }
    });
  }

  // Gift reveal on the final page
  const giftButton = document.getElementById("gift-button");
  const finalReveal = document.getElementById("final-reveal");
  if (giftButton && finalReveal) {
    giftButton.addEventListener("click", () => {
      giftButton.classList.add("open");
      giftButton.disabled = true;
      window.setTimeout(() => {
        finalReveal.hidden = false;
        finalReveal.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 650);
    });
  }
});
