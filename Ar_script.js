let questions = [ 
  {
    q: "প্রথম প্রশ্ন: তোমার দৃষ্টিতে ফুটবলের সেরা খেলোয়াড় কে ?",
    options: ["A. মেসি", "B. মেরাডোনা", "C. পেলে", "D. রোনালদো"],
    ans: "C. পেলে",
    allCorrect: true
  },
  {
    q: "দ্বিতীয় প্রশ্ন: আপনি কি মনে করেন ফুটবলে বিশ্বকাপ সেরা বিশ্ব সেরা হওয়া যায় না পৃথিবী তাকে মনে রাখে না ?",
    options: ["A. যায়", "B. যায় না", "C. বিতর্কিত", "D. মন্তব্য নেই"],
    ans: "A. যায়",
    branch: { "B. যায় না": 2, "default": 3 } 
    // 👉 'যায় না' দিলে যাবে index 2 (বিশেষ প্রশ্ন),
    // অন্য উত্তর বা Next দিলে যাবে index 3 (চতুর্থ প্রশ্ন)
  },
  {
    q: "বিশেষ প্রশ্ন: তাহলে বলেন যে ১৯৮৪ সালে বিশ্বকাপ কে নিয়ে ছিলো ?",
    options: ["A. Maradona  ", "B. Gary", "C. Linkar ", "D. জানি না "],
    ans: "D. জানি না "
  },
  {
    q: "চতুর্থ প্রশ্ন: বাসে ১০ জন আছে, ৫ জন উঠলো। এখন কতজন?",
    options: ["A. 12", "B. 15", "C. 20", "D. 25"],
    ans: "B. 15"
  }
];

let index = 0, score = 0, rightCount = 0, wrongCount = 0;

function startQuiz() {
  document.getElementById("infoForm").style.display = "none";
  updateStatus();
  nextQuestion();
}

function updateStatus() {
  document.getElementById("status").innerHTML =
    `✅ সঠিক: ${rightCount} | ❌ ভুল: ${wrongCount} | ⭐ স্কোর: ${score}`;
}

function nextQuestion() {
  if(index < questions.length) {
    let q = questions[index];
    let optionsHTML = "";
    q.options.forEach(opt => {
      optionsHTML += `<button onclick="checkAnswer(this, '${opt}')">${opt}</button>`;
    });

    document.getElementById("quiz").innerHTML = `
      <p>${q.q}</p>
      ${optionsHTML}
      <button class="next" onclick="skipQuestion()">Next Question</button>
    `;
  } else {
    document.getElementById("quiz").innerHTML = `<h3>কুইজ শেষ! মোট স্কোর: ${score}</h3>`;
  }
}

function checkAnswer(btn, selected) {
  let currentQ = questions[index];

  if(currentQ.allCorrect) {
    btn.classList.add("correct");
    score += 100;
    rightCount++;
    index++;
  } else {
    if(selected == currentQ.ans) {
      btn.classList.add("correct");
      score += 100;
      rightCount++;
    } else {
      btn.classList.add("wrong");
      wrongCount++;
      document.querySelectorAll("#quiz button").forEach(b => {
        if(b.innerText == currentQ.ans) b.classList.add("correct");
      });
    }

    if(index === 1) {  
      if(currentQ.branch && currentQ.branch[selected] !== undefined) {
        index = currentQ.branch[selected];
      } else if(currentQ.branch && currentQ.branch["default"] !== undefined) {
        index = currentQ.branch["default"];
      } else {
        index++;
      }
    } else {
      index++;
    }
  }

  updateStatus();

  // disable করার আগে রঙ বসানো হয়েছে, তাই রঙ থাকবে
  document.querySelectorAll("#quiz button").forEach(b => {
    if(!b.classList.contains("next")) b.disabled = true;
  });

  nextQuestion();
}


function skipQuestion() {
  let currentQ = questions[index];
  if(index === 1 && currentQ.branch && currentQ.branch["default"] !== undefined) {
    index = currentQ.branch["default"];
  } else {
    index++;
  }
  nextQuestion();
}
