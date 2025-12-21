/**
 * ==========================================
 * PART 0: 開場動畫 (新增)
 * ==========================================
 */
// 網頁載入 3 秒後，讓 UI 介面浮現
setTimeout(() => {
  const mainContainer = document.querySelector(".main-container");
  if (mainContainer) {
    mainContainer.style.opacity = "1";
  }
}, 3000);

/**
 * ==========================================
 * PART 1: 背景動畫 (維持不變)
 * ==========================================
 */
const canvas = document.getElementById("matrix-bg");
const ctx = canvas.getContext("2d");
const matrixChars =
  "ὦ φῶς, τελευταῖόν σε προσβλέψαιμι νῦν, ὅστις πέφασμαι φύς τ᾽ ἀφ᾽ ὧν οὐ χρῆν, ξὺν οἷς τ᾽ οὐ χρῆν ὁμιλῶν, οὕς τέ μ᾽ οὐκ ἔδει κτανών.";

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const fontSize = 16;
let columns = 0;
let drops = [];

function initDrops() {
  columns = Math.floor(canvas.width / fontSize);
  drops = [];
  for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -canvas.height;
  }
}
initDrops();
window.addEventListener("resize", initDrops);

function draw() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.03)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#0F0";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < columns; i++) {
    const text = matrixChars.charAt(
      Math.floor(Math.random() * matrixChars.length)
    );
    const x = i * fontSize;
    const y = drops[i];

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 2);

    if (Math.random() > 0.98) {
      ctx.fillStyle = "#fff";
    } else {
      ctx.fillStyle = "#0F0";
    }
    ctx.fillText(text, 0, 0);
    ctx.restore();

    drops[i] += fontSize;
    if (drops[i] > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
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
const magicSpan = document.getElementById("magic-word"); // [修改] 只選取那個要變的 Span

// 用於記錄當前載入的模板 ('A' 或 'B')
let currentTemplate = null;
// 記錄標題是否已經揭示過
let isTitleRevealed = false;

// 定義變數文字
const WORD_REVEALED = "天道";

function loadContent(contentHtml, type) {
  const isExpanded = contentAreaWrapper.style.display === "block";

  currentTemplate = type;
  closeBtn.classList.add("visible");

  if (!isExpanded) {
    contentAreaWrapper.classList.remove("closing");
    contentArea.innerHTML = contentHtml;
    contentAreaWrapper.style.display = "block";
    contentAreaWrapper.classList.add("opening");
    setTimeout(() => contentAreaWrapper.classList.remove("opening"), 500);
  } else {
    contentArea.classList.add("fading-out");
    setTimeout(() => {
      contentArea.innerHTML = contentHtml;
      contentAreaWrapper.scrollTop = 0;
      contentArea.classList.remove("fading-out");
    }, 200);
  }
}

// 監聽滾動事件
contentAreaWrapper.addEventListener("scroll", () => {
  // 只有在模板 B 且標題尚未揭示時才檢查
  if (currentTemplate === "B" && !isTitleRevealed) {
    const scrollPosition =
      contentAreaWrapper.scrollTop + contentAreaWrapper.clientHeight;
    const bottomThreshold = contentAreaWrapper.scrollHeight - 10;

    if (scrollPosition >= bottomThreshold) {
      revealTitle();
    }
  }
});

// [修改] 只改變 Span 的文字
function revealTitle() {
  isTitleRevealed = true;

  // 1. Span 淡出
  magicSpan.classList.add("changing");

  // 2. 等待淡出動畫 (0.5s) 後更換文字，再淡入
  setTimeout(() => {
    magicSpan.innerText = WORD_REVEALED;
    magicSpan.classList.remove("changing");
  }, 500);
}

// 關閉功能
closeBtn.addEventListener("click", () => {
  closeBtn.classList.remove("visible");
  contentAreaWrapper.classList.add("closing");

  // [修改] 這裡移除了 resetTitle() 的呼叫
  // 讓標題維持在當前的狀態 (不論是 □□ 還是 天道)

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
