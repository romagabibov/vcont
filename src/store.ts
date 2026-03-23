export const LS_AUTH = "vcont_admin_authed_v2";
export const LS_PASS = "vcont_admin_pass_v1";
export const LS_CFG  = "vcont_cfg_v2";
export const LS_TEAM = "vcont_team_v2";
export const LS_LOGO = "vcont_logos_v2";
export const LS_GAL  = "vcont_gallery_v2";
export const LS_LEAD = "vcont_leads_v2";

export const uid = () => Math.random().toString(16).slice(2) + Date.now().toString(16);

export const defaultCfg = {
  heroTitle: "BOLD<br><span class='outline-text'>MARKETING</span>",
  heroSub: "Мы создаем визуальные экосистемы для брендов, которые стремятся к доминированию. Никакого шума. Только результат.",
  phone: "+994 55 000 00 00",
  aboutIntro: "Маркетинг привлекает внимание, а дизайн удерживает его. Мы объединяем аналитический подход с премиальной эстетикой, чтобы ваш бренд не просто существовал, а доминировал на рынке."
};

export const defaultTeam = [
  {
    id: uid(),
    idx: 1,
    num: "01",
    name: "Elena M.",
    role: "Head of Marketing",
    bio: "Разрабатывает стратегии продвижения, анализирует рынок и выстраивает воронки продаж, которые конвертируют. Превращает цифры в прибыль.",
    photo: ""
  },
  {
    id: uid(),
    idx: 2,
    num: "02",
    name: "Victor K.",
    role: "Art Director & Lead Designer",
    bio: "Создает визуальную ДНК бренда. Отвечает за премиальный UI/UX, типографику и эстетику каждого пикселя. Делает так, чтобы бренд выглядел дорого.",
    photo: ""
  }
];

export const defaultLogos = [
  { id: uid(), text: "SAMSUNG", url: "" },
  { id: uid(), text: "NIKE", url: "" },
  { id: uid(), text: "ADIDAS", url: "" },
  { id: uid(), text: "ZARA", url: "" },
  { id: uid(), text: "VOGUE", url: "" },
  { id: uid(), text: "SPOTIFY", url: "" }
];

export const defaultGallery = [
  { id: uid(), title: "Дизайн-аналитика", desc: "Глубокий аудит визуального присутствия конкурентов и поиск точек роста для вашего бренда.", img: "" },
  { id: uid(), title: "Идеи для компаний", desc: "Разработка креативных концепций и нестандартных решений, которые выделяют вас на фоне остальных.", img: "" },
  { id: uid(), title: "Визуальный стиль", desc: "Создание премиальной айдентики, UI/UX дизайна и motion-графики, формирующих доверие.", img: "" }
];

export function getJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function setJSON<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function ensureData() {
  if (!localStorage.getItem(LS_CFG)) setJSON(LS_CFG, defaultCfg);
  if (!localStorage.getItem(LS_TEAM)) setJSON(LS_TEAM, defaultTeam);
  if (!localStorage.getItem(LS_LOGO)) setJSON(LS_LOGO, defaultLogos);
  if (!localStorage.getItem(LS_GAL)) setJSON(LS_GAL, defaultGallery);
  if (!localStorage.getItem(LS_LEAD)) setJSON(LS_LEAD, []);
}
