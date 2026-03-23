import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, Area, AreaChart } from 'recharts';
import { useLanguage } from '../i18n';

export default function Calculator() {
  const { t } = useLanguage();
  const [design, setDesign] = useState(50);
  const [marketing, setMarketing] = useState(50);
  const [idea, setIdea] = useState(50);
  const [style, setStyle] = useState(50);
  const [chartData, setChartData] = useState<any[]>([]);
  const [lift, setLift] = useState(0);

  useEffect(() => {
    // Calculate normalized values (0-100)
    const normDesign = design;
    const normMarketing = marketing;
    const normIdea = idea;
    const normStyle = style;

    // Base lift is 1.0 (100%)
    // Synergy: if design and marketing are both high, lift increases exponentially
    const synergy = (normDesign * normMarketing) / 10000; 
    const baseLift = 1 + (normIdea / 100) * 0.5 + (normStyle / 100) * 0.5;
    const totalLift = baseLift + synergy * 2; // Max lift around 4.0 (400%)

    setLift(totalLift);

    // Generate chart data representing growth over 12 months
    const data = [];
    let currentRevenue = 10000; // Base starting revenue
    for (let i = 1; i <= 12; i++) {
      // Growth rate depends on totalLift
      const growthRate = 1 + (totalLift / 12); 
      currentRevenue = currentRevenue * growthRate;
      data.push({
        month: `M${i}`,
        revenue: Math.round(currentRevenue),
        baseline: Math.round(10000 * Math.pow(1.05, i)) // 5% baseline growth
      });
    }
    setChartData(data);
  }, [design, marketing, idea, style]);

  const Slider = ({ label, value, setValue, color }: any) => (
    <div className="mb-8">
      <div className="flex justify-between items-end mb-4">
        <label className="uppercase tracking-widest text-xs font-bold opacity-80">{label}</label>
        <span className="font-display text-2xl" style={{ color }}>{value}%</span>
      </div>
      <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          className="absolute top-0 left-0 h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ type: "spring", bounce: 0, duration: 0.5 }}
        />
        <input 
          type="range" 
          min="0" max="100" 
          value={value} 
          onChange={(e) => setValue(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );

  return (
    <div className="bg-black border border-white/10 p-8 md:p-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-gold)] opacity-5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="uppercase tracking-widest text-sm opacity-50 font-bold mb-4">{t('calc.title')}</div>
          <h3 className="text-4xl md:text-5xl font-display uppercase tracking-wide mb-8 leading-tight">
            {t('calc.desc')}
          </h3>
          
          <div className="mt-8">
            <Slider label={t('calc.design')} value={design} setValue={setDesign} color="#C5A059" />
            <Slider label={t('calc.marketing')} value={marketing} setValue={setMarketing} color="#FFFFFF" />
            <Slider label={t('calc.idea')} value={idea} setValue={setIdea} color="#888888" />
            <Slider label={t('calc.style')} value={style} setValue={setStyle} color="#C5A059" />
          </div>
        </div>

        <div className="lg:col-span-7 bg-white/5 border border-white/10 p-8 flex flex-col">
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div>
              <div className="uppercase tracking-widest text-xs opacity-50 font-bold mb-2">{t('calc.synergy')}</div>
              <div className="text-5xl md:text-7xl font-display text-[var(--color-gold)]">
                {(lift * 100 - 100).toFixed(0)}%
              </div>
            </div>
            <div>
              <div className="uppercase tracking-widest text-xs opacity-50 font-bold mb-2">{t('calc.roi')}</div>
              <div className="text-5xl md:text-7xl font-display">
                {((lift * 100 - 100) * 1.5).toFixed(0)}%
              </div>
            </div>
          </div>

          <div className="flex-grow min-h-[300px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C5A059" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis hide domain={['dataMin', 'dataMax + 10000']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0B0B10', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '0px' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="baseline" stroke="rgba(255,255,255,0.2)" strokeWidth={2} fillOpacity={1} fill="url(#colorBaseline)" />
                <Area type="monotone" dataKey="revenue" stroke="#C5A059" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-6 mt-6 text-xs uppercase tracking-widest font-bold opacity-60">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[var(--color-gold)]" />
              <span>{t('calc.withVcont')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-white/20" />
              <span>{t('calc.baseline')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
