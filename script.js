function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.add("hidden"));
  const sec = document.getElementById(id);
  if (sec) sec.classList.remove("hidden");

  const goGames = document.getElementById("goGamesBtn");
  const inGame = ["memoryGame", "speedGame", "mathGame"].includes(id);
  goGames.style.display = inGame ? "none" : "inline-block";
}

/* فتح الألعاب */
document.getElementById("goGamesBtn").addEventListener("click", () => showSection("gameMenu"));
document.getElementById("backToMainFromGames").addEventListener("click", () => showSection("mainMenu"));

document.querySelectorAll(".play-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const game = btn.dataset.game;
    if (game === "memory") openMemory();
    if (game === "speed") openSpeed();
    if (game === "math") openMath();
  });
});

/* لعبة تذكر الكود */
let memoryCurrent = "";
function openMemory() {
  showSection("memoryGame");
  const display = document.getElementById("memoryCodeDisplay");
  const input = document.getElementById("memoryInput");
  const result = document.getElementById("memoryResult");

  input.value = "";
  result.classList.add("hidden");
  input.style.display = "none";
  display.classList.remove("hidden");
  memoryCurrent = genCode(5);
  display.textContent = memoryCurrent;

  setTimeout(() => {
    display.classList.add("hidden");
    input.style.display = "block";
    input.focus();
  }, 4000);

  document.getElementById("memoryVerify").onclick = () => {
    const val = input.value.trim().toUpperCase();
    result.classList.remove("hidden");
    if (val === memoryCurrent) {
      result.textContent = "✅ أحسنت! الكود صحيح!";
      result.className = "result-message correct";
    } else {
      result.textContent = `❌ خطأ! الكود كان: ${memoryCurrent}`;
      result.className = "result-message wrong";
    }
  };
  document.getElementById("memoryPlayAgain").onclick = openMemory;
  document.getElementById("memoryBack").onclick = () => showSection("gameMenu");
}

/* لعبة اختبار السرعة */
function openSpeed() {
  showSection("speedGame");
  const target = document.getElementById("speedTarget");
  const input = document.getElementById("speedInput");
  const result = document.getElementById("speedResult");

  let char = randomChar();
  target.textContent = char;
  target.classList.remove("hidden");
  input.style.display = "none";
  result.classList.add("hidden");

  setTimeout(() => {
    target.classList.add("hidden");
    input.style.display = "block";
    input.focus();
  }, 1000);

  setTimeout(() => {
    const val = input.value.trim().toUpperCase();
    result.classList.remove("hidden");
    if (val === char) {
      result.textContent = "✅ أحسنت!";
      result.className = "result-message correct";
    } else {
      result.textContent = "❌ خطأ!";
      result.className = "result-message wrong";
    }
  }, 4000);

  document.getElementById("speedPlayAgain").onclick = openSpeed;
  document.getElementById("speedBack").onclick = () => showSection("gameMenu");
}

/* لعبة الرياضيات */
function openMath() {
  showSection("mathGame");
  const problem = document.getElementById("mathProblem");
  const input = document.getElementById("mathInput");
  const result = document.getElementById("mathResult");
  const a = Math.floor(Math.random() * 10) + 2;
  const b = Math.floor(Math.random() * 10) + 2;
  problem.textContent = `${a} × ${b}`;
  result.classList.add("hidden");

  document.getElementById("mathVerify").onclick = () => {
    const val = Number(input.value);
    result.classList.remove("hidden");
    if (val === a * b) {
      result.textContent = "✅ صحيح!";
      result.className = "result-message correct";
    } else {
      result.textContent = "❌ خطأ!";
      result.className = "result-message wrong";
    }
  };
  document.getElementById("mathPlayAgain").onclick = openMath;
  document.getElementById("mathBack").onclick = () => showSection("gameMenu");
}

/* مولد أكواد */
function genCode(len) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}
function randomChar() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return chars[Math.floor(Math.random() * chars.length)];
}

showSection("mainMenu");
