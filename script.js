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
 * PART 1: 背景動畫 (紅色版)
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
  // [修改] 拖尾效果：用極淡的紅色或純黑
  // 這裡建議用純黑帶一點點紅，或者維持黑色讓拖尾乾淨
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // [修改] 主字體顏色：紅色
  ctx.fillStyle = "#F00";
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
      ctx.fillStyle = "#fff"; // 白色閃爍保持不變
    } else {
      // [修改] 一般文字顏色：紅色
      ctx.fillStyle = "#F00";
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
 * PART 2: 互動與標題邏輯 (無須變動，僅複製即可)
 * ==========================================
 */
const contentAreaWrapper = document.getElementById("content-area-wrapper");
const contentArea = document.getElementById("content-area");
const btnATriggers = document.querySelectorAll(".btn-trigger-a");
const btnBTriggers = document.querySelectorAll(".btn-trigger-b");
const closeBtn = document.getElementById("close-btn");
const magicSpan = document.getElementById("magic-word");

let currentTemplate = null;
let isTitleRevealed = false;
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

contentAreaWrapper.addEventListener("scroll", () => {
  if (currentTemplate === "B" && !isTitleRevealed) {
    const scrollPosition =
      contentAreaWrapper.scrollTop + contentAreaWrapper.clientHeight;
    const bottomThreshold = contentAreaWrapper.scrollHeight - 10;

    if (scrollPosition >= bottomThreshold) {
      revealTitle();
    }
  }
});

function revealTitle() {
  isTitleRevealed = true;
  magicSpan.classList.add("changing");
  setTimeout(() => {
    magicSpan.innerText = WORD_REVEALED;
    magicSpan.classList.remove("changing");
  }, 500);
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
