const checks = [...document.querySelectorAll(".task-check")];
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");
const progressMessage = document.getElementById("progress-message");
const resetButton = document.getElementById("reset-btn");
const todayKey = new Date().toLocaleDateString("en-CA");
const storageKey = `green-data-lab-${todayKey}`;

function saveProgress() {
  const completed = checks.filter(c => c.checked).map(c => c.dataset.task);
  localStorage.setItem(storageKey, JSON.stringify(completed));
}
function updateProgress() {
  const completed = checks.filter(c => c.checked).length;
  progressText.textContent = `${completed} / ${checks.length}`;
  progressBar.style.width = `${completed / checks.length * 100}%`;
  progressMessage.textContent = completed === 3
    ? "오늘의 실천을 모두 완료했어요. 수고했어요!"
    : completed === 0 ? "작은 실천부터 시작해 보세요."
    : `${checks.length - completed}개 항목이 남았어요. 조금만 더 실천해 봐요.`;
  saveProgress();
}
function loadProgress() {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  checks.forEach(c => c.checked = saved.includes(c.dataset.task));
  updateProgress();
}
checks.forEach(c => c.addEventListener("change", updateProgress));
resetButton.addEventListener("click", () => {
  checks.forEach(c => c.checked = false);
  updateProgress();
});
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
loadProgress();
