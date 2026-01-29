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

function initDrops() {
  columns = Math.floor(canvas.width / fontSize);
  drops = [];
  textIndices = [];

  // 決定使用哪個字串來源
  const sourceText = isAwakened ? chineseChars : greekChars;

  for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -canvas.height;
    textIndices[i] = Math.floor(Math.random() * sourceText.length);
  }
}
initDrops();
window.addEventListener("resize", initDrops);

function draw() {
  // 拖尾效果：根據狀態改變底色殘影
  // 青色模式用極淡黑青，紅色模式用極淡黑紅
  if (isAwakened) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)"; // 紅色模式下的拖尾
  } else {
    ctx.fillStyle = "rgba(0, 10, 10, 0.1)"; // 青色模式下稍微深一點的拖尾
  }
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 設定字體與顏色
  const currentColor = isAwakened ? "#F00" : "#0FF"; // 紅 vs 青
  ctx.fillStyle = currentColor;
  ctx.font = fontSize + "px monospace";

  // 決定當前要畫的字串庫
  const sourceText = isAwakened ? chineseChars : greekChars;

  for (let i = 0; i < columns; i++) {
    // 取字邏輯 (維持閱讀性)
    const charIndex = textIndices[i] % sourceText.length;
    const text = sourceText.charAt(charIndex);

    const x = i * fontSize;
    const y = drops[i];

    ctx.save();

    if (isAwakened) {
      // [覺醒模式]: 中文，不需要旋轉，直接畫
      // 微調 X 位置讓中文置中一點 (因為中文字較寬)
      ctx.translate(x, y);
      // 中文不需要旋轉 (rotate(0))
    } else {
      // [一般模式]: 希臘文，維持旋轉 90 度
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 2);
    }

    // 閃爍邏輯
    if (Math.random() > 0.98) {
      ctx.fillStyle = "#fff";
    } else {
      ctx.fillStyle = currentColor;
    }

    ctx.fillText(text, 0, 0);
    ctx.restore();

    // 更新位置
    drops[i] += fontSize;
    textIndices[i]++;

    // 循環邏輯
    if (drops[i] > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
      // 重置時隨機跳轉到句子的不同位置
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

function loadContent(contentHtml, type) {
  const isExpanded = contentAreaWrapper.style.display === "block";

  // [關鍵修正 1] 按下按鈕瞬間，先將當前模板設為 null
  // 這會立即使 scroll 監聽器失效，防止在切換過程中誤觸發
  currentTemplate = null;

  closeBtn.classList.add("visible");

  if (!isExpanded) {
    // 情況 1: 從關閉狀態打開
    contentAreaWrapper.classList.remove("closing");
    contentArea.innerHTML = contentHtml;
    contentAreaWrapper.style.display = "block";

    // 因為是剛打開，scrollTop 必定是 0，可以直接設定狀態
    currentTemplate = type;

    contentAreaWrapper.classList.add("opening");
    setTimeout(() => contentAreaWrapper.classList.remove("opening"), 500);
  } else {
    // 情況 2: 在兩個分頁間切換 (BUG 發生處)
    contentArea.classList.add("fading-out");

    setTimeout(() => {
      contentArea.innerHTML = contentHtml;

      // 先重置捲動位置
      contentAreaWrapper.scrollTop = 0;

      // [關鍵修正 2] 只有在內容換好、且捲動條歸零「之後」
      // 才將狀態更新為新頁面，這樣就不會讀到舊頁面的捲動位置
      currentTemplate = type;

      contentArea.classList.remove("fading-out");
    }, 200);
  }
}

// [修改] 監聽器邏輯：當關鍵字「毀滅」出現在頁面下方三分之一處時觸發
contentAreaWrapper.addEventListener("scroll", () => {
  if (currentTemplate === "B" && !isTitleRevealed) {
    // 1. 尋找包含關鍵字「毀滅」的段落元素
    const allParagraphs = contentArea.querySelectorAll("p");
    let targetElement = null;

    for (const p of allParagraphs) {
      if (p.textContent.includes("毀滅")) {
        targetElement = p;
        break;
      }
    }

    // 2. 如果找到了該元素，計算位置並判斷
    if (targetElement) {
      const rect = targetElement.getBoundingClientRect();

      // [關鍵修改] 設定觸發線為視窗高度的 3/4 處
      // 例如：螢幕高 900px，觸發線就在 600px 處。
      // 當文字頂部 (rect.top) 向上滾動超過這條線時，就會觸發。
      const triggerLine = window.innerHeight * (3 / 4);

      // 觸發條件：
      // rect.top <= triggerLine: 文字已經滾動到觸發線上方
      // rect.bottom > 0: 文字還沒完全滾出視窗頂部
      if (rect.top <= triggerLine && rect.bottom > 0) {
        revealTitle();
      }
    }
  }
});
function revealTitle() {
  if (isTitleRevealed) return;

  isTitleRevealed = true;
  isAwakened = true;

  // 1. [關鍵] 瞬間切換標題，不使用任何計時器
  // 直接將文字換掉，就像系統故障一樣
  magicSpan.innerText = WORD_REVEALED;
  // 確保沒有任何會觸發淡出的 class
  magicSpan.classList.remove("changing");

  // 2. 觸發震動特效
  document.body.classList.add("shaking");
  // 0.2秒後移除震動 (維持故障的短暫性)
  setTimeout(() => {
    document.body.classList.remove("shaking");
  }, 200);

  // 3. 切換覺醒狀態 (顏色瞬間變紅)
  document.body.classList.add("awakened");

  // (選用) 讓背景代碼雨也瞬間重置，增加混亂感
  // initDrops();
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
