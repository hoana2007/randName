const namesInput = document.getElementById("namesInput");
const drawBtn = document.getElementById("drawBtn");
const autoBtn = document.getElementById("autoBtn");
const stopBtn = document.getElementById("stopBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const resultName = document.getElementById("resultName");
const historyList = document.getElementById("historyList");
const historyCount = document.getElementById("historyCount");

let autoTimer = null;
let history = [];

function getNames() {
  return namesInput.value
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
}

function renderHistory() {
  historyList.innerHTML = "";
  historyCount.textContent = `${history.length} mục`;

  if (history.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "Chưa có tên nào được gọi.";
    historyList.appendChild(emptyItem);
    return;
  }

  history.slice(-10).forEach((name, index) => {
    const item = document.createElement("li");
    item.textContent = `${index + 1}. ${name}`;
    historyList.appendChild(item);
  });
}

function addToHistory(name) {
  history.push(name);
  if (history.length > 20) {
    history = history.slice(-20);
  }
  renderHistory();
}

function showName(name) {
  resultName.textContent = name;
  resultName.classList.remove("active");
  void resultName.offsetWidth;
  resultName.classList.add("active");
  addToHistory(name);
}

function pickRandomName() {
  const names = getNames();

  if (names.length === 0) {
    resultName.textContent = "Vui lòng nhập ít nhất một tên.";
    return;
  }

  const randomIndex = Math.floor(Math.random() * names.length);
  showName(names[randomIndex]);
}

function stopAutoMode() {
  if (autoTimer) {
    clearTimeout(autoTimer);
    autoTimer = null;
  }

  drawBtn.disabled = false;
  autoBtn.disabled = false;
  stopBtn.disabled = true;
}

function clearHistory() {
  history = [];
  renderHistory();
}

function startAutoMode() {
  const names = getNames();

  if (names.length === 0) {
    resultName.textContent = "Vui lòng nhập ít nhất một tên.";
    return;
  }

  drawBtn.disabled = true;
  autoBtn.disabled = true;
  stopBtn.disabled = false;

  const playNextName = () => {
    const randomIndex = Math.floor(Math.random() * names.length);
    const nextName = names[randomIndex];
    showName(nextName);
    autoTimer = window.setTimeout(playNextName, 2000);
  };

  playNextName();
}

drawBtn.addEventListener("click", pickRandomName);
autoBtn.addEventListener("click", startAutoMode);
stopBtn.addEventListener("click", stopAutoMode);
clearHistoryBtn.addEventListener("click", clearHistory);

namesInput.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    pickRandomName();
  }
});

renderHistory();
