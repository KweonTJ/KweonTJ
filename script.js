"use strict";

const root = document.documentElement;
const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Preferences remain available in this tab. */
    }
  },
};
const palettes = ["frost", "fairway", "canopy", "ember", "sand"];
function setPalette(name) {
  if (!palettes.includes(name)) name = "frost";
  root.dataset.palette = name;
  document.querySelector(
    'input[name="palette"][value="' + name + '"]',
  ).checked = true;
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(
    root,
  )
    .getPropertyValue("--bg")
    .trim();
}
setPalette(root.dataset.palette);
for (const radio of document.querySelectorAll('input[name="palette"]')) {
  radio.addEventListener("change", () => {
    setPalette(radio.value);
    storage.set("ktj-palette", radio.value);
  });
}
window.addEventListener("storage", (event) => {
  if (event.key === "ktj-palette" || event.key === null)
    setPalette(storage.get("ktj-palette"));
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const motion = document.getElementById("motion-toggle");
let motionRequested = storage.get("ktj-motion") !== "off";
function syncMotion() {
  const enabled = motionRequested && !reducedMotion.matches;
  root.dataset.motion = enabled ? "on" : "off";
  motion.setAttribute("aria-pressed", String(enabled));
  const label = reducedMotion.matches
    ? "시스템에서 애니메이션 줄이기 사용 중"
    : enabled
      ? "애니메이션 끄기"
      : "애니메이션 켜기";
  motion.setAttribute("aria-label", label);
  motion.title = label;
  motion.disabled = reducedMotion.matches;
}
motion.addEventListener("click", () => {
  motionRequested = !motionRequested;
  storage.set("ktj-motion", motionRequested ? "on" : "off");
  syncMotion();
});
reducedMotion.addEventListener("change", syncMotion);
syncMotion();
let mapVisible = true;
function syncVisibility() {
  root.style.setProperty(
    "--animation-play",
    document.hidden || !mapVisible ? "paused" : "running",
  );
}
document.addEventListener("visibilitychange", syncVisibility);
new IntersectionObserver(([entry]) => {
  mapVisible = entry.isIntersecting;
  syncVisibility();
}).observe(document.querySelector(".landscape-panel"));

const interests = {
  perception: {
    kicker: "PERCEPTION / 3D 인지",
    title: "세상을 로봇의 좌표로.",
    description:
      "RGB-D와 영상에서 얻은 정보를 로봇이 이해할 수 있는 공간 정보로 연결합니다.",
    tags: ["RGB-D", "OpenCV", "TF2"],
    icon: "i-scan",
  },
  learning: {
    kicker: "LEARNING / 강화학습",
    title: "경험으로 배우는 움직임.",
    description:
      "시뮬레이션에서 동작을 학습하고, 학습한 정책을 로봇이 실행할 수 있는 소프트웨어로 연결하는 데 관심이 있습니다.",
    tags: ["PyTorch", "PPO", "MuJoCo"],
    icon: "i-network",
  },
  control: {
    kicker: "CONTROL / 로봇 시스템",
    title: "관측을 동작으로 연결하기.",
    description:
      "인지와 학습의 결과를 제어와 로봇 인터페이스로 연결합니다. 각 부분이 하나의 시스템으로 동작하도록 구성합니다.",
    tags: ["ROS 2", "ros2_control", "C++ / Python"],
    icon: "i-control",
  },
};
const tabs = [...document.querySelectorAll("[data-interest]")];
function selectInterest(tab) {
  const data = interests[tab.dataset.interest];
  for (const item of tabs) {
    item.setAttribute("aria-selected", String(item === tab));
    item.tabIndex = item === tab ? 0 : -1;
  }
  document
    .getElementById("interest-detail")
    .setAttribute("aria-labelledby", tab.id);
  document.getElementById("interest-kicker").textContent = data.kicker;
  document.getElementById("interest-title").textContent = data.title;
  document.getElementById("interest-description").textContent =
    data.description;
  document
    .querySelector("#interest-icon use")
    .setAttribute("href", "#" + data.icon);
  document.getElementById("interest-tags").replaceChildren(
    ...data.tags.map((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      return span;
    }),
  );
}
for (const tab of tabs) {
  tab.addEventListener("click", () => selectInterest(tab));
  tab.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(tab);
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = tabs[(index + 1) % tabs.length];
    if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = tabs[(index - 1 + tabs.length) % tabs.length];
    if (event.key === "Home") next = tabs[0];
    if (event.key === "End") next = tabs.at(-1);
    if (next) {
      event.preventDefault();
      selectInterest(next);
      next.focus();
    }
  });
}

const menu = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");
function closeMenu(restoreFocus = false) {
  nav.classList.remove("is-open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "메뉴 열기");
  if (restoreFocus) menu.focus();
}
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open"))
    closeMenu(true);
});
document.addEventListener("click", (event) => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
});
matchMedia("(min-width: 961px)").addEventListener("change", () => closeMenu());

const sectionIds = ["top", "about", "research", "toolkit", "contact"];
const sections = sectionIds.map((id) => document.getElementById(id));
let scrollPending = false;
function updateNavigation() {
  scrollPending = false;
  const atBottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 5;
  const current = atBottom
    ? sections.at(-1)
    : [...sections]
        .reverse()
        .find((section) => section.getBoundingClientRect().top <= 180) ||
      sections[0];
  for (const link of document.querySelectorAll(".main-nav a, .nav-rail a")) {
    if (link.hash === "#" + current.id)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener(
  "scroll",
  () => {
    if (!scrollPending) {
      scrollPending = true;
      requestAnimationFrame(updateNavigation);
    }
  },
  { passive: true },
);
updateNavigation();

let copyTimer;
document.getElementById("copy-email").addEventListener("click", async () => {
  const status = document.getElementById("copy-status");
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText("cbnuai@chungbuk.ac.kr");
    status.textContent = "이메일 주소를 복사했습니다.";
  } catch {
    status.textContent =
      "복사가 지원되지 않습니다. 위 이메일 주소를 선택해 복사해 주세요.";
  }
  copyTimer = setTimeout(() => {
    status.textContent = "";
  }, 6000);
});
