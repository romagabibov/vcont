import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getJSON, setJSON, LS_CFG, LS_TEAM, LS_LOGO, LS_GAL, LS_LEAD, defaultCfg, defaultTeam, defaultLogos, defaultGallery, ensureData, uid } from './store';
import Calculator from './components/Calculator';
import AdminModal from './components/AdminModal';
import TeamModal from './components/TeamModal';
import { useLanguage } from './i18n';
import { X } from 'lucide-react';

export default function App() {
  const { lang, setLang, t } = useLanguage();
  const [cfg, setCfg] = useState(defaultCfg);
  const [team, setTeam] = useState<any[]>([]);
  const [logos, setLogos] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isTeamOpen, setIsTeamOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<any>(null);

  // Form state
  const [fName, setFName] = useState('');
  const [fEmail, setFEmail] = useState('');
  const [fCompany, setFCompany] = useState('');
  const [fBudget, setFBudget] = useState('');
  const [fMessage, setFMessage] = useState('');
  const [formStatus, setFormStatus] = useState('');
  const [isWiping, setIsWiping] = useState(false);

  useEffect(() => {
    ensureData();
    loadData();
  }, []);

  const loadData = () => {
    setCfg(getJSON(LS_CFG, defaultCfg));
    setTeam(getJSON(LS_TEAM, defaultTeam).sort((a: any, b: any) => (a.idx || 0) - (b.idx || 0)));
    setLogos(getJSON(LS_LOGO, defaultLogos));
    setGallery(getJSON(LS_GAL, defaultGallery));
  };

  const triggerWipe = (callback?: () => void) => {
    setIsWiping(true);
    setTimeout(() => {
      if (callback) callback();
    }, 300);
    setTimeout(() => setIsWiping(false), 1000);
  };

  const scrollTo = (id: string) => {
    triggerWipe(() => {
      const el = document.getElementById(id);
      if (el) {
        const headerOffset = 96;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'instant' });
      }
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fName || !fEmail || !fBudget || !fMessage) {
      setFormStatus('Заполни обязательные поля.');
      return;
    }

    const lead = {
      id: uid(),
      createdAt: new Date().toISOString(),
      name: fName.trim(),
      email: fEmail.trim(),
      company: fCompany.trim(),
      budget: fBudget.trim(),
      message: fMessage.trim()
    };

    const leads = getJSON(LS_LEAD, []);
    leads.unshift(lead);
    setJSON(LS_LEAD, leads);

    setFName('');
    setFEmail('');
    setFCompany('');
    setFBudget('');
    setFMessage('');
    setFormStatus('Заявка отправлена (сохранено в браузере).');
    setTimeout(() => setFormStatus(''), 5000);
  };

  return (
    <div className="min-h-screen relative">
      <div className="grain"></div>

      <AnimatePresence>
        {isWiping && (
          <motion.div
            initial={{ opacity: 0, x: -60, y: 40, rotate: -7, scale: 1.03 }}
            animate={{ opacity: [0, 1, 1, 0], x: 140, y: -90, rotate: 7 }}
            transition={{ duration: 0.8, ease: "easeOut", opacity: { times: [0, 0.2, 0.6, 1] } }}
            className="pointer-events-none fixed -inset-[25%] z-[2500] mix-blend-screen blur-[0.2px]"
            style={{
              background: `radial-gradient(900px 520px at 20% 35%, rgba(197,160,89,.22), transparent 60%),
                           linear-gradient(90deg, transparent, rgba(244,239,231,.18), transparent),
                           radial-gradient(900px 560px at 80% 70%, rgba(74,14,14,.18), transparent 60%)`
            }}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-24 px-6 md:px-16 flex justify-between items-center z-40 bg-[var(--color-glass)] backdrop-blur-xl border-b border-white/10">
        <div className="font-black text-2xl tracking-[5px] select-none">VCONT</div>
        <nav className="hidden md:flex items-center space-x-10">
          <button onClick={() => scrollTo('about')} className="text-white/70 hover:text-[var(--color-gold)] uppercase text-xs tracking-widest transition-colors font-bold">{t('nav.strategy')}</button>
          <button onClick={() => setIsTeamOpen(true)} className="text-white/70 hover:text-[var(--color-gold)] uppercase text-xs tracking-widest transition-colors font-bold">{t('nav.team')}</button>
          <button onClick={() => scrollTo('work')} className="text-white/70 hover:text-[var(--color-gold)] uppercase text-xs tracking-widest transition-colors font-bold">{t('nav.process')}</button>
          <button onClick={() => scrollTo('stats')} className="text-white/70 hover:text-[var(--color-gold)] uppercase text-xs tracking-widest transition-colors font-bold">{t('nav.calc')}</button>
          <button onClick={() => scrollTo('contact')} className="text-white/70 hover:text-[var(--color-gold)] uppercase text-xs tracking-widest transition-colors font-bold">{t('nav.order')}</button>
          <button onClick={() => setIsAdminOpen(true)} className="glass-btn px-4 py-2 uppercase text-xs tracking-widest font-bold">{t('nav.cabinet')}</button>
          
          <div className="flex gap-2 text-xs font-bold tracking-widest ml-4 border-l border-white/20 pl-4">
            <button onClick={() => setLang('az')} className={lang === 'az' ? 'text-[var(--color-gold)]' : 'text-white/50'}>AZ</button>
            <button onClick={() => setLang('ru')} className={lang === 'ru' ? 'text-[var(--color-gold)]' : 'text-white/50'}>RU</button>
            <button onClick={() => setLang('en')} className={lang === 'en' ? 'text-[var(--color-gold)]' : 'text-white/50'}>EN</button>
          </div>
        </nav>
        <div className="md:hidden flex items-center gap-4">
          <div className="flex gap-2 text-xs font-bold tracking-widest">
            <button onClick={() => setLang('az')} className={lang === 'az' ? 'text-[var(--color-gold)]' : 'text-white/50'}>AZ</button>
            <button onClick={() => setLang('ru')} className={lang === 'ru' ? 'text-[var(--color-gold)]' : 'text-white/50'}>RU</button>
            <button onClick={() => setLang('en')} className={lang === 'en' ? 'text-[var(--color-gold)]' : 'text-white/50'}>EN</button>
          </div>
          <button onClick={() => setIsAdminOpen(true)} className="glass-btn px-4 py-2 uppercase text-xs tracking-widest font-bold">{t('nav.cabinet')}</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24">
        
        {/* Hero */}
        <section id="home" className="min-h-[90vh] flex flex-col justify-center px-6 md:px-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto w-full relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-[clamp(4rem,12vw,10rem)] font-black leading-[0.85] uppercase tracking-tighter mb-8 font-display"
              dangerouslySetInnerHTML={{ __html: cfg.heroTitle }}
            />
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="max-w-xl text-lg font-light opacity-80 border-l-2 border-[var(--color-gold)] pl-5"
            >
              {cfg.heroSub}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="glass-plate mt-12 max-w-3xl p-6 md:p-8"
            >
              <div className="uppercase tracking-[4px] text-sm opacity-80 font-bold">{t('hero.plate')}</div>
            </motion.div>
          </div>

          <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[400px] h-[400px] opacity-90 hidden lg:block">
            <svg viewBox="0 0 200 200" className="w-full h-full animate-[spin_20s_linear_infinite]">
              <path id="circlePath" d="M 100, 100 m -75, 0 a 75,75 0 1,0 150,0 a 75,75 0 1,0 -150,0" fill="transparent"/>
              <text fill="#F4EFE7" fontSize="12" letterSpacing="4" fontWeight="bold">
                <textPath href="#circlePath">PREMIUM DESIGN • DIGITAL STRATEGY • VCONT •</textPath>
              </text>
            </svg>
          </div>
        </section>

        {/* About / Strategy */}
        <section id="about" className="py-32 px-6 md:px-16 border-t border-white/5 relative">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit">
                <motion.h2 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="text-6xl md:text-8xl uppercase tracking-tighter font-display leading-[0.85] mb-8" 
                  dangerouslySetInnerHTML={{ __html: t('about.title') }} 
                />
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-xl font-light opacity-70 border-l-2 border-[var(--color-gold)] pl-6"
                >
                  {cfg.aboutIntro}
                </motion.div>
              </div>
              
              <div className="lg:col-span-7 grid gap-8">
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="bg-white/5 border border-white/10 p-10 md:p-14 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-full border border-[var(--color-gold)] flex items-center justify-center text-[var(--color-gold)] font-display text-xl">01</div>
                    <h3 className="text-3xl font-display uppercase tracking-wide">{t('about.buildTitle')}</h3>
                  </div>
                  <div className="grid gap-4">
                    {[t('about.build1'), t('about.build2'), t('about.build3'), t('about.build4')].map((item, i) => (
                      <div key={i} className="flex items-start gap-4 py-4 border-b border-white/5 last:border-0">
                        <div className="w-2 h-2 mt-2 bg-[var(--color-gold)] rounded-full shrink-0" />
                        <p className="text-lg opacity-80">{item}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="bg-[var(--color-gold)] text-black p-10 md:p-14"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-full border border-black flex items-center justify-center text-black font-display text-xl">02</div>
                    <h3 className="text-3xl font-display uppercase tracking-wide">{t('about.scaleTitle')}</h3>
                  </div>
                  <p className="text-xl font-medium leading-relaxed opacity-90">
                    {t('about.scaleDesc')}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats / Calculator */}
        <section id="stats" className="min-h-screen flex flex-col justify-center px-6 md:px-16 py-24 border-t border-white/5">
          <div className="max-w-7xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <Calculator />
            </motion.div>
          </div>
        </section>

        {/* Work / Gallery */}
        <section id="work" className="py-32 px-6 md:px-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <motion.h2 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="text-6xl md:text-8xl uppercase tracking-tighter font-display leading-[0.85]" 
                dangerouslySetInnerHTML={{ __html: t('work.title') }} 
              />
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-md text-lg opacity-70"
              >
                {t('work.desc')}
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {gallery.map((g, i) => (
                <motion.div 
                  key={g.id} 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative h-[500px] overflow-hidden bg-white/5 cursor-pointer"
                >
                  {g.img ? (
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                      style={{ backgroundImage: `url(${g.img})` }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="uppercase tracking-widest text-xs font-bold text-[var(--color-gold)] mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{t('work.process')}</div>
                    <h3 className="text-3xl font-display uppercase tracking-wide mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">{g.title}</h3>
                    <p className="text-lg opacity-0 group-hover:opacity-80 transition-opacity duration-500 delay-300">{g.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="py-24 border-t border-white/5 overflow-hidden bg-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-16 mb-12">
            <h2 className="text-sm tracking-[5px] uppercase opacity-50 font-bold text-center">{t('contact.weWorkWith')}</h2>
          </div>
          <div className="flex overflow-hidden">
            <div className="flex gap-16 items-center whitespace-nowrap animate-[marquee_20s_linear_infinite]">
              {[...logos, ...logos, ...logos].map((logo, i) => (
                <div key={i} className="text-3xl md:text-5xl font-display uppercase tracking-wider opacity-30 hover:opacity-100 transition-opacity cursor-default">
                  {logo.text}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-32 px-6 md:px-16 border-t border-white/5 bg-black relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--color-gold)] opacity-5 blur-[150px] rounded-full pointer-events-none" />
          <div className="max-w-7xl mx-auto w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <motion.h2 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="text-6xl md:text-8xl uppercase tracking-tighter font-display leading-[0.85] mb-8" 
                  dangerouslySetInnerHTML={{ __html: t('contact.title') }} 
                />
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-xl opacity-70 max-w-md mb-12"
                >
                  {t('contact.desc')}
                </motion.p>
                
                <div className="space-y-6">
                  <div>
                    <div className="text-sm uppercase tracking-widest opacity-50 mb-2">Email</div>
                    <a href="mailto:hello@vcont.agency" className="text-2xl font-display hover:text-[var(--color-gold)] transition-colors">hello@vcont.agency</a>
                  </div>
                  <div>
                    <div className="text-sm uppercase tracking-widest opacity-50 mb-2">Phone</div>
                    <a href={`tel:${cfg.phone.replace(/\s/g, '')}`} className="text-2xl font-display hover:text-[var(--color-gold)] transition-colors">{cfg.phone}</a>
                  </div>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="bg-white/5 border border-white/10 p-8 md:p-12"
              >
                <form onSubmit={handleFormSubmit} className="grid gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest opacity-60 mb-2">{t('contact.name')}</label>
                      <input 
                        type="text" 
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:border-[var(--color-gold)] outline-none transition-colors text-lg"
                        value={fName} onChange={e => setFName(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest opacity-60 mb-2">{t('contact.email')}</label>
                      <input 
                        type="email" 
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:border-[var(--color-gold)] outline-none transition-colors text-lg"
                        value={fEmail} onChange={e => setFEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest opacity-60 mb-2">{t('contact.company')}</label>
                      <input 
                        type="text" 
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:border-[var(--color-gold)] outline-none transition-colors text-lg"
                        value={fCompany} onChange={e => setFCompany(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest opacity-60 mb-2">{t('contact.budget')}</label>
                      <select 
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:border-[var(--color-gold)] outline-none transition-colors text-lg appearance-none"
                        value={fBudget} onChange={e => setFBudget(e.target.value)}
                        required
                      >
                        <option value="" disabled className="bg-black text-white/50">{t('contact.select')}</option>
                        <option value="до $1k" className="bg-black text-white">{t('contact.b1')}</option>
                        <option value="$1k–$3k" className="bg-black text-white">{t('contact.b2')}</option>
                        <option value="$3k–$10k" className="bg-black text-white">{t('contact.b3')}</option>
                        <option value="$10k+" className="bg-black text-white">{t('contact.b4')}</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest opacity-60 mb-2">{t('contact.message')}</label>
                    <textarea 
                      className="w-full bg-transparent border-b border-white/20 py-3 focus:border-[var(--color-gold)] outline-none transition-colors text-lg resize-none h-24"
                      value={fMessage} onChange={e => setFMessage(e.target.value)}
                      required
                    ></textarea>
                  </div>
                  <div className="pt-4 flex gap-4">
                    <button type="submit" className="bg-[var(--color-gold)] text-black font-bold uppercase tracking-widest text-sm py-4 px-8 hover:bg-white transition-colors w-full md:w-auto">
                      {t('contact.send')}
                    </button>
                    <button type="button" onClick={() => { setFName(''); setFEmail(''); setFCompany(''); setFBudget(''); setFMessage(''); setFormStatus(''); }} className="border border-white/20 text-white font-bold uppercase tracking-widest text-sm py-4 px-8 hover:bg-white/10 transition-colors w-full md:w-auto">
                      {t('contact.clear')}
                    </button>
                  </div>
                  {formStatus && <div className="mt-4 text-[var(--color-gold)] tracking-wide text-sm">{formStatus}</div>}
                </form>
              </motion.div>
            </div>
          </div>
        </section>

      </main>

      <footer className="py-16 px-6 border-t border-white/10 text-center text-xs tracking-[5px] opacity-60 bg-white/5 uppercase font-bold">
        © 2026 VCONT AGENCY | Powered by <a href="https://coyora.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-gold)] transition-colors">Coyora Studio</a>
      </footer>

      {/* Modals */}
      <AdminModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} onUpdate={loadData} />
      <TeamModal isOpen={isTeamOpen} onClose={() => setIsTeamOpen(false)} team={team} />

      <AnimatePresence>
        {selectedPerson && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
            onClick={() => setSelectedPerson(null)}
          >
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="glass-card w-full max-w-4xl p-8 md:p-10 relative"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <h4 className="uppercase tracking-widest font-black text-xl">Team Member</h4>
                <button onClick={() => setSelectedPerson(null)} className="text-white/50 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 items-start">
                <div 
                  className="w-full aspect-[4/5] border border-white/10 bg-cover bg-center"
                  style={{ 
                    backgroundImage: selectedPerson.photo ? `url(${selectedPerson.photo})` : 'none',
                    background: selectedPerson.photo ? undefined : 'radial-gradient(260px 260px at 30% 20%, rgba(197,160,89,.22), transparent 60%), linear-gradient(180deg, rgba(255,255,255,.06), rgba(10,10,12,.82))'
                  }}
                />
                <div>
                  <div className="uppercase tracking-widest text-xs opacity-75 font-bold mb-2">{t('team.role')}</div>
                  <div className="font-black tracking-wide uppercase text-3xl md:text-4xl leading-tight mb-2">{selectedPerson.name}</div>
                  <div className="opacity-80 text-lg mb-6">{selectedPerson.role}</div>
                  <div className="opacity-80 leading-relaxed border-t border-white/10 pt-6 text-lg">
                    {selectedPerson.bio}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

