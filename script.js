
function addScenario() {
  const input = document.getElementById("scenarioInput");
  const name = input.value.trim();

  const list = document.getElementById("scenarioList");

  if (name === "") return;

  if (list.children.length >= 10) {
    alert("登録できるのは10個までです！");
    return;
  }

  const item = document.createElement("li");
  const title = document.createElement("span");
  title.textContent = name;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  deleteButton.onclick = function() {
    item.remove();
    updateCount();
    updatePoster();
    saveData();
  };

  item.appendChild(title);
  item.appendChild(deleteButton);
  list.appendChild(item);

  input.value = "";

  updateCount();
  updatePoster();
  saveData();
}

function updateCount() {
  const count =
    document.getElementById("scenarioList").children.length;

  document.getElementById("count").textContent =
    count + " / 10 件";
}


function updatePoster() {
  const list = document.getElementById("scenarioList");
  const poster = document.getElementById("posterList");

  // 名前をポスターに反映
  const userName = document.getElementById("userName").value.trim();
  const author = document.getElementById("posterAuthor");

  author.textContent = userName ? "CREATED BY " + userName : "";

  // シナリオ一覧を更新
  poster.innerHTML = "";

  if (list.children.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "シナリオを登録してください";
    poster.appendChild(message);
    return;
  }

  Array.from(list.children).forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "poster-item";

    const number = document.createElement("span");
    number.className = "poster-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const name = document.createElement("span");
    name.className = "poster-name";
    name.textContent = item.querySelector("span").textContent;

    row.appendChild(number);
    row.appendChild(name);
    poster.appendChild(row);
  });
}

function savePoster() {
  const poster = document.getElementById("poster");

  html2canvas(poster, {
    scale: 2,
    backgroundColor: null
  }).then(function(canvas) {
    const link = document.createElement("a");

    link.download = "TRPG_JOURNAL_2027.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
  });
}
function shareToX() {
  const userName = document.getElementById("userName").value.trim();

  const text = (userName || "だれか") +
    "で作ったよ！\n#2027年に通過したいシナリオ10選";

  const url = "https://twitter.com/intent/tweet?text=" +
    encodeURIComponent(text);

  window.open(url, "_blank");
}
// 入力内容を保存する
function saveData() {
  const userName = document.getElementById("userName").value;
  const items = document.querySelectorAll("#scenarioList li");

  const scenarios = Array.from(items).map(item =>
    item.querySelector("span").textContent
  );

  const data = {
    userName: userName,
    scenarios: scenarios
  };

  localStorage.setItem("trpgJournalData", JSON.stringify(data));
}

// 保存した内容を読み込む
function loadData() {
  const saved = localStorage.getItem("trpgJournalData");

  if (!saved) return;

  const data = JSON.parse(saved);

  document.getElementById("userName").value = data.userName || "";

  const input = document.getElementById("scenarioInput");

  (data.scenarios || []).forEach(name => {
    input.value = name;
    addScenario();
  });

  updatePoster();
}

// 名前を入力したら自動保存
document.getElementById("userName").addEventListener("input", saveData);

// ページを開いたときに読み込む
loadData();