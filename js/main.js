const projects = {
  relay: {
    index: "PROJECT 01",
    title: "양액제조프로그램",
    text: "Daesin Smart Farm 13의 양액 제조 화면입니다. NO₃-N, NH₄-N, 인산, 칼륨, 칼슘, 마그네슘, 황, 철, 구리, 붕소, 망간, 아연, 몰리브덴의 현재 농도(ppm)와 목표 양액을 나란히 두고 mg/L·me/L·PPM·μM으로 환산합니다. 질산칼슘, 킬레이트철, 황산망간 같은 시약을 고르면 조제 결과가 정상인지 바로 표시됩니다. 옆 패널에서는 비료 재고 예측, 소모품 관리, SFarm AI와 Closed Loop·공급 단가·이상 기후 대응 메모를 함께 봅니다.",
    tags: ["양액", "PPM·me", "K-Farm"],
    tone: "thumb-relay",
    image: "SmartFram_nutrient.png"
  },
  ledger: {
    index: "PROJECT 02",
    title: "SmartFram IOT",
    text: "Way to Modbus 구성입니다. SMPS 전원을 받는 아두이노(MMB)가 토양 센서와 연결되고, 라즈베리 파이와 양방향으로 통신합니다. 파이는 Node-RED, SQLite, Flask, Mosquitto MQTT 브로커로 데이터를 모으고 RS485 Modbus로 PC·게이트웨이와 잇습니다. 개발 쪽은 VS Code, Python, Docker, HiveMQ에서 K-Farm Architect의 Next.js·Tailwind·Supabase 화면까지 한 흐름으로 이어집니다.",
    tags: ["Modbus", "MQTT", "Node-RED"],
    tone: "thumb-ledger",
    image: "SmartFram_IOT.png"
  },
  notes: {
    index: "PROJECT 03",
    title: "Nebula Notes",
    text: "긴 글을 성운처럼 펼치되, 목차와 검색은 항상 손끝에 둡니다. 마크다운 미리보기와 편집을 같은 폭에 맞춰 글을 쓰는 리듬이 끊기지 않게 했습니다.",
    tags: ["Editor", "Markdown", "Search"],
    tone: "thumb-notes"
  },
  gate: {
    index: "PROJECT 04",
    title: "Lunar Gate",
    text: "가입부터 첫 설정까지 네 단계로 줄인 온보딩입니다. 각 단계의 제목, 남은 항목, 오류 메시지를 한 흐름으로 두어 처음 온 사람도 관문을 통과할 수 있게 했습니다.",
    tags: ["Auth", "Onboarding", "A11y"],
    tone: "thumb-gate"
  },
  cart: {
    index: "PROJECT 05",
    title: "Comet Cart",
    text: "목록은 빠르게 스캔하고, 결제는 느리게 확인하도록 속도를 나눈 스토어프론트입니다. 상품 카드의 가격과 이름을 같은 자리에 고정해 스크롤 중에도 비교가 끊기지 않습니다.",
    tags: ["Commerce", "Checkout", "Responsive"],
    tone: "thumb-cart"
  }
};

const header = document.querySelector("#header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const dialog = document.querySelector("#project-dialog");
const form = document.querySelector("#contact-form");

function paintStars() {
  const canvas = document.querySelector("#starfield");
  const ctx = canvas.getContext("2d");
  const stars = [];
  let width = 0;
  let height = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars.length = 0;
    const count = Math.round((width * height) / 9000);
    for (let i = 0; i < count; i += 1) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.2,
        a: Math.random(),
        s: Math.random() * 0.015 + 0.004
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach((star) => {
      const alpha = 0.35 + Math.abs(Math.sin(star.a)) * 0.65;
      ctx.fillStyle = `rgba(232, 242, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function frame() {
    stars.forEach((star) => {
      star.a += star.s;
    });
    draw();
    window.requestAnimationFrame(frame);
  }

  resize();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    draw();
  } else {
    frame();
  }
  window.addEventListener("resize", resize);
}

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  nav.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}, { passive: true });

const sections = ["projects", "about", "contact"]
  .map((id) => document.getElementById(id));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const link = nav.querySelector(`a[href="#${entry.target.id}"]`);
    if (link && entry.isIntersecting) {
      nav.querySelectorAll("a").forEach((item) => item.classList.remove("is-active"));
      link.classList.add("is-active");
    }
  });
}, { rootMargin: "-40% 0px -50% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

function openProject(key) {
  const project = projects[key];
  if (!project) return;
  document.querySelector("#dialog-index").textContent = project.index;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-text").textContent = project.text;
  const tags = document.querySelector("#dialog-tags");
  tags.replaceChildren();
  project.tags.forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    tags.append(item);
  });
  const visual = document.querySelector("#dialog-visual");
  visual.className = `dialog-visual thumb ${project.tone}`;
  visual.replaceChildren();
  if (project.image) {
    const link = document.createElement("a");
    link.href = project.image;
    link.target = "_blank";
    link.rel = "noopener";
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `${project.title} 화면`;
    link.append(img);
    visual.append(link);
    visual.classList.add("has-shot");
  }
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  }
}

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.open));
});

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
document.querySelector("#dialog-contact").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const rules = {
  name: (value) => (value.trim().length >= 2 ? "" : "이름은 두 글자 이상 입력해 주세요."),
  email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "이메일 형식을 확인해 주세요."),
  message: (value) => (value.trim().length >= 10 ? "" : "메시지는 10자 이상 입력해 주세요.")
};

function showError(input, message) {
  const error = document.getElementById(`${input.id}-error`);
  input.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message;
  return !message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = document.querySelector("#form-status");
  status.textContent = "";
  status.classList.remove("is-error");

  const fields = ["name", "email", "message"].map((id) => form.elements[id]);
  const valid = fields
    .map((input) => showError(input, rules[input.name](input.value)))
    .every(Boolean);

  if (!valid) {
    status.textContent = "입력값을 다시 확인해 주세요.";
    status.classList.add("is-error");
    fields.find((input) => input.getAttribute("aria-invalid") === "true").focus();
    return;
  }

  const name = form.elements.name.value.trim();
  form.reset();
  fields.forEach((input) => input.setAttribute("aria-invalid", "false"));
  status.textContent = `${name}님, 신호를 받았습니다. 이 데모는 서버로 전송하지 않고 화면에서만 확인합니다.`;
});

paintStars();
