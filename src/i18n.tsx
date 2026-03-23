import React, { createContext, useContext, useState, ReactNode } from 'react';

type Lang = 'ru' | 'en' | 'az';

const translations = {
  ru: {
    nav: { strategy: "Стратегия", team: "О нас", process: "Процесс", calc: "Калькулятор", order: "Заявка", cabinet: "Cabinet" },
    hero: { plate: "Premium Design • Digital Strategy • Performance • Motion" },
    about: { title: "Стратегия<br/>как оружие", build: "What we build", buildTitle: "Симбиоз маркетинга и дизайна", build1: "Глубокая аналитика рынка и конкурентов", build2: "Разработка уникального позиционирования", build3: "Премиальный визуальный язык и UI/UX", build4: "Омниканальные стратегии продвижения", scale: "How we scale", scaleTitle: "Рост через эстетику и данные", scaleDesc: "Мы не делаем просто 'красиво'. Каждый визуальный элемент подкреплен маркетинговой гипотезой. Это позволяет снижать стоимость привлечения клиента и повышать LTV, сохраняя люксовое восприятие бренда." },
    team: { title: "О нас", role: "Role" },
    work: { title: "Как мы<br/>работаем", desc: "Мы предлагаем комплексный подход: от глубинной аналитики до создания уникального визуального стиля. Наши условия прозрачны, а результаты измеримы.", process: "VCONT PROCESS" },
    calc: { title: "Эффективность<br/>как формула", desc: "Настрой микс: сколько в проекте дизайна, маркетинга, идеи и стиля. Графики меняются сразу и показывают баланс и “прогноз” роста.", tip: "Tip: если маркетинг высокий, но дизайн унылый, ты просто быстрее сольёшь бюджет", mix: "VCONT MIX CALCULATOR", lift: "Projected Lift", design: "Design", marketing: "Marketing", idea: "Idea", style: "Style", traj: "KPI TRAJECTORY", synergy: "Synergy Lift", roi: "Estimated ROI", withVcont: "With VCONT", baseline: "Baseline" },
    contact: { title: "Заявка<br/>на проект", desc: "Оставь заявку. Мы вернёмся с предложением, где эстетика не убивает эффективность (и наоборот).", weWorkWith: "Мы работаем с", partners: "Наши партнеры", contacts: "Contacts", note: "Пиши с задачей, дедлайном, бюджетом и что для тебя “дорого”. Мы не кусаемся, но планку держим.", form: "Brief Form", formTitle: "Let’s build something sharp.", name: "Имя", email: "Email", company: "Компания", budget: "Бюджет", message: "Сообщение", send: "Send", clear: "Clear", select: "Выберите", b1: "до $1k", b2: "$1k–$3k", b3: "$3k–$10k", b4: "$10k+" }
  },
  en: {
    nav: { strategy: "Strategy", team: "About Us", process: "Process", calc: "Calculator", order: "Order", cabinet: "Cabinet" },
    hero: { plate: "Premium Design • Digital Strategy • Performance • Motion" },
    about: { title: "Strategy<br/>as a weapon", build: "What we build", buildTitle: "Symbiosis of marketing and design", build1: "Deep market and competitor analytics", build2: "Development of unique positioning", build3: "Premium visual language and UI/UX", build4: "Omnichannel promotion strategies", scale: "How we scale", scaleTitle: "Growth through aesthetics and data", scaleDesc: "We don't just make things 'pretty'. Every visual element is backed by a marketing hypothesis. This allows us to reduce customer acquisition costs and increase LTV while maintaining a luxury brand perception." },
    team: { title: "About Us", role: "Role" },
    work: { title: "How we<br/>work", desc: "We offer a comprehensive approach: from in-depth analytics to creating a unique visual style. Our conditions are transparent, and the results are measurable.", process: "VCONT PROCESS" },
    calc: { title: "Efficiency<br/>as a formula", desc: "Adjust the mix: how much design, marketing, idea, and style is in the project. Charts change instantly and show balance and projected growth.", tip: "Tip: if marketing is high but design is dull, you'll just drain your budget faster", mix: "VCONT MIX CALCULATOR", lift: "Projected Lift", design: "Design", marketing: "Marketing", idea: "Idea", style: "Style", traj: "KPI TRAJECTORY", synergy: "Synergy Lift", roi: "Estimated ROI", withVcont: "With VCONT", baseline: "Baseline" },
    contact: { title: "Project<br/>Request", desc: "Leave a request. We will return with an offer where aesthetics do not kill efficiency (and vice versa).", weWorkWith: "We work with", partners: "Our partners", contacts: "Contacts", note: "Write with the task, deadline, budget, and what “expensive” means to you. We don't bite, but we keep the bar high.", form: "Brief Form", formTitle: "Let’s build something sharp.", name: "Name", email: "Email", company: "Company", budget: "Budget", message: "Message", send: "Send", clear: "Clear", select: "Select", b1: "up to $1k", b2: "$1k–$3k", b3: "$3k–$10k", b4: "$10k+" }
  },
  az: {
    nav: { strategy: "Strategiya", team: "Haqqımızda", process: "Proses", calc: "Kalkulyator", order: "Sifariş", cabinet: "Kabinet" },
    hero: { plate: "Premium Dizayn • Rəqəmsal Strategiya • Performans • Motion" },
    about: { title: "Silah kimi<br/>strategiya", build: "Nə qururuq", buildTitle: "Marketinq və dizaynın simbiozu", build1: "Dərin bazar və rəqib analitikası", build2: "Unikal mövqeləndirmənin inkişafı", build3: "Premium vizual dil və UI/UX", build4: "Omnikanal təşviqat strategiyaları", scale: "Necə böyüyürük", scaleTitle: "Estetika və məlumat vasitəsilə böyümə", scaleDesc: "Biz sadəcə 'gözəl' etmirik. Hər bir vizual element marketinq fərziyyəsi ilə dəstəklənir. Bu, lüks brend qavrayışını qoruyaraq müştəri cəlb etmə xərclərini azaltmağa və LTV-ni artırmağa imkan verir." },
    team: { title: "Haqqımızda", role: "Rol" },
    work: { title: "Necə<br/>işləyirik", desc: "Biz kompleks yanaşma təklif edirik: dərin analitikadan unikal vizual üslubun yaradılmasına qədər. Şərtlərimiz şəffafdır və nəticələr ölçülə biləndir.", process: "VCONT PROSESİ" },
    calc: { title: "Düstur kimi<br/>səmərəlilik", desc: "Qarışığı tənzimləyin: layihədə nə qədər dizayn, marketinq, ideya və üslub var. Qrafiklər dərhal dəyişir və balansı və proqnozlaşdırılan artımı göstərir.", tip: "İpucu: marketinq yüksəkdirsə, lakin dizayn darıxdırıcıdırsa, büdcənizi daha tez xərcləyəcəksiniz", mix: "VCONT QARIŞIQ KALKULYATORU", lift: "Proqnozlaşdırılan Artım", design: "Dizayn", marketing: "Marketinq", idea: "İdeya", style: "Üslub", traj: "KPI TRAYEKTORİYASI", synergy: "Sinerji Artımı", roi: "Təxmini ROI", withVcont: "VCONT ilə", baseline: "Baza" },
    contact: { title: "Layihə<br/>Sifarişi", desc: "Sifariş buraxın. Estetikanın səmərəliliyi öldürmədiyi (və əksinə) bir təkliflə qayıdacağıq.", weWorkWith: "Biz işləyirik", partners: "Tərəfdaşlarımız", contacts: "Əlaqə", note: "Tapşırıq, son tarix, büdcə və sizin üçün “bahalı”nın nə demək olduğunu yazın. Biz dişləmirik, amma səviyyəni yüksək tuturuq.", form: "Qısa Forma", formTitle: "Gəlin kəskin bir şey quraq.", name: "Ad", email: "E-poçt", company: "Şirkət", budget: "Büdcə", message: "Mesaj", send: "Göndər", clear: "Təmizlə", select: "Seçin", b1: "$1k-a qədər", b2: "$1k–$3k", b3: "$3k–$10k", b4: "$10k+" }
  }
};

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>('ru');

  const t = (path: string) => {
    const keys = path.split('.');
    let current: any = translations[lang];
    for (const key of keys) {
      if (current[key] === undefined) return path;
      current = current[key];
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
