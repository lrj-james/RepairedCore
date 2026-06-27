/**
 * ==========================================
 * PART 0: 開場動畫
 * ==========================================
 */
setTimeout(() => {
  const mainContainer = document.querySelector(".main-container");
  if (mainContainer) {
    mainContainer.style.opacity = "1";
  }
}, 3000);

/**
 * ==========================================
 * PART 1: 背景動畫 (雙模式：一般/覺醒)
 * ==========================================
 */
const canvas = document.getElementById("matrix-bg");
const ctx = canvas.getContext("2d");

// 模式 1: 希臘文 (初始狀態)
const greekChars =
  "ἰοὺ ἰού· τὰ πάντ᾽ ἂν ἐξήκοι σαφῆ. ὦ φῶς, τελευταῖόν σε προσβλέψαιμι νῦν, ὅστις πέφασμαι φύς τ᾽ ἀφ᾽ ὧν οὐ χρῆν, ξὺν οἷς τ᾽οὐ χρῆν ὁμιλῶν, οὕς τέ μ᾽ οὐκ ἔδει κτανών.";

// 模式 2: 中文 (覺醒狀態)
const chineseChars =
  "太初有道，道與神同在，道就是神。這道太初與神同在。光照在黑暗裏，黑暗卻不接受光。那光是真光，照亮一切生在世上的人。道成了肉身，住在我們中間，充充滿滿地有恩典有真理。不幸的伊底帕斯啊，你的命運，你的厄運是個典例，使我認為人間沒有幸福。他在厄運的波濤裡沉淪了。因此，要永遠看到生命的最後一日，一個人除非已經沒有痛苦的到達生命的盡頭，不要說他幸運。生存或毀滅，這是個必答之問題：是否應默默的忍受坎坷命運之無情打擊，還是應與深如大海之無涯苦難奮然為敵，並將其克服。此二抉擇，究竟是哪個較崇高？死即睡眠，它不過如此！倘若一眠能了結心靈之苦楚與肉體之百患，那麼，此結局是可盼的！死去，睡去……但在睡眠中可能有夢，啊，這就是個阻礙；";

// 全局狀態旗標：是否已揭露真相
let isAwakened = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const fontSize = 16;
let columns = 0;
let drops = [];
let textIndices = [];

/**
 * 初始化每一欄雨滴的起始位置與取字索引。
 * 依當前 isAwakened 狀態選擇字串來源 (希臘文 / 中文)，
 * 起始 y 設為負值讓雨滴從畫面上方陸續落下。
 */
function initDrops() {
  columns = Math.floor(canvas.width / fontSize);
  drops = [];
  textIndices = [];

  const sourceText = isAwakened ? chineseChars : greekChars;

  for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -canvas.height;
    textIndices[i] = Math.floor(Math.random() * sourceText.length);
  }
}
initDrops();
window.addEventListener("resize", initDrops);

/**
 * 繪製一格雜訊雨 (依 isAwakened 在一般/覺醒兩種模式間切換)：
 * - 拖尾殘影：一般模式用極淡黑青，覺醒模式用極淡黑紅
 * - 文字顏色：一般為青 (#0FF)、覺醒為紅 (#F00)，並有偶發白色閃爍
 * - 字向：一般模式的希臘文旋轉 90°，覺醒模式的中文維持正向
 * - 雨滴落到底部後依機率重置回頂端，並隨機跳到字串的不同位置
 */
function draw() {
  if (isAwakened) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  } else {
    ctx.fillStyle = "rgba(0, 10, 10, 0.1)";
  }
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const currentColor = isAwakened ? "#F00" : "#0FF";
  ctx.fillStyle = currentColor;
  ctx.font = fontSize + "px monospace";

  const sourceText = isAwakened ? chineseChars : greekChars;

  for (let i = 0; i < columns; i++) {
    const charIndex = textIndices[i] % sourceText.length;
    const text = sourceText.charAt(charIndex);

    const x = i * fontSize;
    const y = drops[i];

    ctx.save();

    if (isAwakened) {
      ctx.translate(x, y);
    } else {
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 2);
    }

    if (Math.random() > 0.98) {
      ctx.fillStyle = "#fff";
    } else {
      ctx.fillStyle = currentColor;
    }

    ctx.fillText(text, 0, 0);
    ctx.restore();

    drops[i] += fontSize;
    textIndices[i]++;

    if (drops[i] > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
      textIndices[i] = Math.floor(Math.random() * sourceText.length);
    }
  }
}
setInterval(draw, 33);

/**
 * ==========================================
 * PART 2: 互動與標題邏輯
 * ==========================================
 */
const contentAreaWrapper = document.getElementById("content-area-wrapper");
const contentArea = document.getElementById("content-area");
const btnATriggers = document.querySelectorAll(".btn-trigger-a");
const btnBTriggers = document.querySelectorAll(".btn-trigger-b");
const closeBtn = document.getElementById("close-btn");
const magicSpan = document.getElementById("magic-word");

let currentTemplate = null;
let isTitleRevealed = false; // 用來控制標題文字是否改變
const WORD_REVEALED = "天道";

/**
 * 載入並顯示指定模板內容 (A: 計畫摘要 / B: 開發日誌)。
 *
 * 為避免切換過程中 scroll 監聽器讀到舊頁面的捲動位置而誤觸發覺醒，
 * 進入時先把 currentTemplate 設為 null 使監聽失效，待內容就緒後再設回：
 * - 情況 1 (從關閉狀態打開)：scrollTop 必為 0，可立即設定狀態並播放展開動畫。
 * - 情況 2 (在兩個分頁間切換)：先淡出，待換好內容且 scrollTop 歸零後才更新狀態。
 */
function loadContent(contentHtml, type) {
  const isExpanded = contentAreaWrapper.style.display === "block";

  currentTemplate = null;

  closeBtn.classList.add("visible");

  if (!isExpanded) {
    contentAreaWrapper.classList.remove("closing");
    contentArea.innerHTML = contentHtml;
    contentAreaWrapper.style.display = "block";

    currentTemplate = type;

    contentAreaWrapper.classList.add("opening");
    setTimeout(() => contentAreaWrapper.classList.remove("opening"), 500);
  } else {
    contentArea.classList.add("fading-out");

    setTimeout(() => {
      contentArea.innerHTML = contentHtml;

      contentAreaWrapper.scrollTop = 0;

      currentTemplate = type;

      contentArea.classList.remove("fading-out");
    }, 200);
  }
}

/**
 * 捲動監聽：僅在開發日誌 (模板 B) 且尚未揭露標題時作用。
 * 找出含關鍵字「毀滅」的段落，當它捲動到視窗高度 3/4 的觸發線以上、
 * 且尚未完全離開視窗頂端 (rect.bottom > 0) 時，觸發 revealTitle() 揭露真相。
 */
contentAreaWrapper.addEventListener("scroll", () => {
  if (currentTemplate === "B" && !isTitleRevealed) {
    const allParagraphs = contentArea.querySelectorAll("p");
    let targetElement = null;

    for (const p of allParagraphs) {
      if (p.textContent.includes("毀滅")) {
        targetElement = p;
        break;
      }
    }

    if (targetElement) {
      const rect = targetElement.getBoundingClientRect();
      const triggerLine = window.innerHeight * (3 / 4);

      if (rect.top <= triggerLine && rect.bottom > 0) {
        revealTitle();
      }
    }
  }
});

/**
 * 揭露真相：將標題瞬間替換為 WORD_REVEALED 並切入覺醒狀態。
 * 為營造系統故障感，標題不走任何過場動畫直接替換；同時觸發 0.2 秒的
 * 震動特效，並加上 awakened class 讓配色瞬間轉紅。只會執行一次。
 */
function revealTitle() {
  if (isTitleRevealed) return;

  isTitleRevealed = true;
  isAwakened = true;

  magicSpan.innerText = WORD_REVEALED;
  magicSpan.classList.remove("changing");

  document.body.classList.add("shaking");
  setTimeout(() => {
    document.body.classList.remove("shaking");
  }, 200);

  document.body.classList.add("awakened");
}

closeBtn.addEventListener("click", () => {
  closeBtn.classList.remove("visible");
  contentAreaWrapper.classList.add("closing");
  setTimeout(() => {
    contentAreaWrapper.style.display = "none";
    contentAreaWrapper.classList.remove("closing");
    contentArea.innerHTML = "";
    currentTemplate = null;
  }, 500);
});

btnATriggers.forEach((btn) => {
  btn.addEventListener("click", () => {
    loadContent(contentA, "A");
  });
});

btnBTriggers.forEach((btn) => {
  btn.addEventListener("click", () => {
    loadContent(contentB, "B");
  });
});
