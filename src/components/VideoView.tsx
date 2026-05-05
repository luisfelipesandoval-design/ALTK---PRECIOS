import React, { useState, useMemo } from 'react';
import { 
  Rocket, 
  X, 
  Scissors,
  Waves,
  Speaker,
  Image,
  Music2,
  Calendar,
  Layers,
  Search,
  CheckCircle2,
  MonitorSmartphone,
  ChevronRight,
  Info,
  Type,
  ShieldCheck,
  Video,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { InteractiveTooltip } from './InteractiveTooltip';
import { 
  MONTAJE_OPTIONS, 
  MATERIAL_OPTIONS,
  RESOLUCION_OPTIONS,
  AUDIO_OPTIONS,
  GRAFICOS_OPTIONS,
  ASPECT_RATIO_OPTIONS,
  PACKAGES,
  ConfigState 
} from '../types';

interface VideoViewProps {
  promoCode: string;
  onPromoChange: (code: string) => void;
  config: ConfigState;
  onConfigChange: React.Dispatch<React.SetStateAction<ConfigState>>;
}

export const VideoView: React.FC<VideoViewProps> = ({ promoCode, onPromoChange, config, onConfigChange }) => {
  const [showOrderSummary, setShowOrderSummary] = useState(false);

  // Helper for dynamic calculation of any config
  const calculateTotal = (cfg: ConfigState) => {
    let base = 5; // Setup Base S/ 5 included in all calculations
    
    const m = MONTAJE_OPTIONS.find(o => o.id === cfg.montaje);
    if (m) base += m.price;
    
    cfg.materialAdicional.forEach(id => {
      const o = MATERIAL_OPTIONS.find(opt => opt.id === id);
      if (o) base += o.price;
    });

    const r = RESOLUCION_OPTIONS.find(o => o.id === cfg.resolucion);
    if (r) base += r.price;

    cfg.audio.forEach(id => {
      const o = AUDIO_OPTIONS.find(opt => opt.id === id);
      if (o) base += o.price;
    });

    cfg.graficos.forEach(id => {
      const o = GRAFICOS_OPTIONS.find(opt => opt.id === id);
      if (o) base += o.price;
    });

    return base;
  };

  const calculateMultiplier = (mins: number) => {
    if (mins <= 1) return 1.0;
    // Linear from 1.0 (at 1 min) to 2.0 (at 30 min)
    // Formula: 1.0 + (mins - 1) * 0.03448 (approx 1/29)
    const multiplier = 1.0 + (mins - 1) * (1.0 / 29);
    return Math.min(2.0, multiplier);
  };

  const pricing = useMemo(() => {
    const baseTotal = calculateTotal(config);
    const items: { name: string; price: number }[] = [];

    const montageOpt = MONTAJE_OPTIONS.find(o => o.id === config.montaje);
    if (montageOpt) items.push({ name: `${montageOpt.name}`, price: montageOpt.price });

    config.materialAdicional.forEach(id => {
      const opt = MATERIAL_OPTIONS.find(o => o.id === id);
      if (opt) items.push({ name: `${opt.name}`, price: opt.price });
    });

    const resOpt = RESOLUCION_OPTIONS.find(o => o.id === config.resolucion);
    if (resOpt) items.push({ name: `${resOpt.name}`, price: resOpt.price });

    config.audio.forEach(id => {
      const opt = AUDIO_OPTIONS.find(o => o.id === id);
      if (opt) items.push({ name: `${opt.name}`, price: opt.price });
    });

    config.graficos.forEach(id => {
      const opt = GRAFICOS_OPTIONS.find(o => o.id === id);
      if (opt) items.push({ name: `${opt.name}`, price: opt.price });
    });

    const multValue = calculateMultiplier(config.duracion);
    const subtotalVideo = baseTotal * multValue;
    const isPromoValid = promoCode === 'VIDEOPROMO';
    const discount = isPromoValid ? subtotalVideo * 0.15 : 0;
    const total = subtotalVideo - discount;

    const currentSetup = calculateTotal(config) - (items.reduce((acc, curr) => acc + curr.price, 0));

    return { 
      baseTotal, subtotalVideo, discount, total, items, multValue, isPromoValid, setupFee: currentSetup
    };
  }, [config, promoCode]);

  const toggleMultiple = (field: 'materialAdicional' | 'audio' | 'graficos', id: string) => {
    onConfigChange(prev => ({
      ...prev,
      [field]: (prev[field] as string[]).includes(id) 
        ? (prev[field] as string[]).filter(item => item !== id) 
        : [...(prev[field] as string[]), id]
    }));
  };

  const applyPackage = (pkgConfig: Partial<ConfigState>) => {
    onConfigChange(prev => ({ ...prev, ...pkgConfig }));
  };

  const shareToWhatsApp = () => {
    const activePkg = PACKAGES.find(p => p.config.montaje === config.montaje && p.config.resolucion === config.resolucion);
    const title = activePkg ? activePkg.name : 'Video Pro Personalizado';
    const text = `¡Hola Luis! 👋 He cotizado un servicio de ${title}. 
📌 Resumen Final:
- Subtotal Base: S/ ${pricing.baseTotal.toFixed(2)}
- Multiplicador de Tiempo: ${pricing.multValue.toFixed(2)}x (${config.duracion} min)
- Descuento Promo: ${pricing.isPromoValid ? '-S/ ' + pricing.discount.toFixed(2) : 'Ninguno'}
🚀 Total Final: S/ ${pricing.total.toFixed(2)}

Servicios incluidos: ${pricing.items.map(i => i.name).join(', ')}`;
    window.open(`https://wa.me/51915978491?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-32">
      {/* Header Section */}
      <div className="bg-surface rounded-bento-lg p-6 border border-outline relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-1 uppercase italic text-on-surface">Configura tu <span className="text-primary not-italic underline decoration-primary/20">Video Pro.</span></h2>
          <p className="text-on-surface-variant text-[11px] max-w-sm font-bold uppercase tracking-widest opacity-80">Ingeniería Audiovisual de Alta Precisión</p>
        </div>
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl opacity-50" />
      </div>

      {/* Presets Grid - Dynamic Calculation */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {PACKAGES.map(pkg => {
          const dynamicPrice = calculateTotal(pkg.config as ConfigState);
          return (
            <button 
              key={pkg.id} 
              onClick={() => applyPackage(pkg.config)}
              className="bg-surface p-4 rounded-2xl border border-outline hover:border-primary transition-all text-left group relative overflow-hidden active:scale-95"
            >
              <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 group-hover:text-primary transition-all">
                <Rocket className="w-4 h-4" />
              </div>
              <h4 className="text-[10px] font-black text-on-surface-variant uppercase mb-1">{pkg.name}</h4>
              <div className="text-lg font-black text-on-surface">S/ {dynamicPrice}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Technical Params */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section: Estructura & Range Slider */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-8">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <Clock className="w-5 h-5 text-primary" />
              <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">01. Tiempo y Formato</h3>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex justify-between items-end mb-2">
                   <label className="text-xs font-black text-on-surface uppercase tracking-tighter flex items-center gap-2">
                     Duración del Video <span className="text-[10px] lowercase font-medium text-on-surface-variant">(Minutos exactos)</span>
                   </label>
                   <div className="text-3xl font-black text-primary italic">{config.duracion} <span className="text-sm not-italic opacity-60">min</span></div>
                </div>
                
                <div className="relative h-2 bg-outline/20 rounded-full">
                  <input 
                    type="range"
                    min="0"
                    max="30"
                    step="1"
                    value={config.duracion}
                    onChange={(e) => onConfigChange(prev => ({ ...prev, duracion: parseInt(e.target.value) }))}
                    className="absolute w-full h-full appearance-none bg-transparent cursor-pointer z-20 accent-primary"
                  />
                  <motion.div 
                    initial={false}
                    animate={{ width: `${(config.duracion / 30) * 100}%` }}
                    className="absolute top-0 left-0 h-full bg-primary rounded-full"
                  />
                </div>

                <div className="flex justify-between text-[10px] font-black text-on-surface-variant uppercase">
                  <span>1 min</span>
                  <span>10 min</span>
                  <span>20 min</span>
                  <span>30 min</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { range: '1-10m', sub: '1.0x-1.3x', active: config.duracion >= 1 && config.duracion <= 10 },
                  { range: '10-20m', sub: '1.3x-1.7x', active: config.duracion > 10 && config.duracion <= 20 },
                  { range: '20-30m', sub: '1.7x-2.0x', active: config.duracion > 20 && config.duracion <= 30 },
                  { range: '30m+', sub: '2.0x Fixed', active: config.duracion > 30 }
                ].map(m => (
                  <div key={m.range} className={`p-2 rounded-xl border text-center transition-all ${m.active ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-outline opacity-40'}`}>
                    <div className="text-[9px] font-black uppercase text-on-surface">{m.range}</div>
                    <div className="text-xs font-black text-primary">{m.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-outline">
                <label className="text-[10px] font-black text-on-surface-variant uppercase mb-3 block tracking-widest">Formato de Salida</label>
                <div className="flex flex-wrap gap-2">
                   {ASPECT_RATIO_OPTIONS.map(opt => (
                     <button
                       key={opt.id}
                       onClick={() => onConfigChange(prev => ({ ...prev, aspectRatio: opt.id }))}
                       className={`px-4 py-2 rounded-xl border-2 flex items-center gap-3 transition-all ${config.aspectRatio === opt.id ? 'border-primary bg-primary/5 text-primary' : 'border-outline hover:border-primary/20 text-on-surface-variant'}`}
                     >
                       <MonitorSmartphone className="w-4 h-4" />
                       <span className="text-xs font-bold">{opt.name}</span>
                     </button>
                   ))}
                </div>
              </div>
          </section>

          {/* Section: Cortes y Audio */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <Scissors className="w-5 h-5 text-secondary" />
              <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">02. POST PRODUCCIÓN</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest underline decoration-secondary/30">Cortes y Estética</h4>
                {MONTAJE_OPTIONS.map(opt => {
                  const active = config.montaje === opt.id;
                  return (
                    <button 
                      key={opt.id}
                      onClick={() => onConfigChange(prev => ({ ...prev, montaje: opt.id }))}
                      className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all group ${active ? 'border-secondary bg-secondary/5' : 'border-outline hover:border-secondary/30'}`}
                    >
                      <div className="flex flex-col text-left">
                        <span className="text-sm font-bold flex items-center gap-2">
                          {opt.name}
                          <InteractiveTooltip 
                            icon={<Scissors className="w-5 h-5" />}
                            title={opt.name}
                            description={opt.description}
                            animationClass="animate-scissors"
                          />
                        </span>
                        <span className="text-[10px] text-on-surface-variant">S/ {opt.price}</span>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${active ? 'bg-secondary' : 'bg-outline'}`} />
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <h4 className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest underline decoration-blue-400/30">Audio Waves Pro</h4>
                {AUDIO_OPTIONS.map(opt => {
                  const active = config.audio.includes(opt.id);
                  const IconComp = opt.id === 'limpieza' ? Waves : (opt.id === 'musica' ? Music2 : Speaker);
                  const animClass = opt.id === 'limpieza' ? 'animate-audio-wave' : (opt.id === 'musica' ? 'animate-music-note' : 'animate-speaker-wave');
                  return (
                    <button 
                      key={opt.id}
                      onClick={() => toggleMultiple('audio', opt.id)}
                      className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all group ${active ? 'border-blue-400 bg-blue-400/5' : 'border-outline hover:border-blue-400/30'}`}
                    >
                      <div className="flex flex-col text-left">
                        <span className="text-sm font-bold flex items-center gap-2">
                          {opt.name}
                          <InteractiveTooltip 
                            icon={<IconComp className="w-5 h-5" />}
                            title={opt.name}
                            description={opt.description}
                            animationClass={animClass}
                          />
                        </span>
                        <span className="text-[10px] text-on-surface-variant">S/ {opt.price}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${active ? 'bg-blue-400 border-blue-400 text-white' : 'border-outline'}`}>
                        {active && <CheckCircle2 className="w-3 h-3" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Supporting options */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <Layers className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">03. Parámetros Visuales</h3>
            </div>

            {/* Material Section */}
            <div className="space-y-4">
               <h4 className="text-[10px] font-black text-on-surface-variant uppercase">Material Adicional</h4>
               <div className="space-y-2">
                 {MATERIAL_OPTIONS.map(opt => {
                   const active = config.materialAdicional.includes(opt.id);
                   const IconComp = opt.id === 'imagenes' ? Image : (opt.id === 'stock-footage' ? Layers : Video);
                   return (
                     <button 
                       key={opt.id}
                       onClick={() => toggleMultiple('materialAdicional', opt.id)}
                       className={`w-full p-3 rounded-xl border-2 flex items-center justify-between transition-all ${active ? 'border-emerald-400 bg-emerald-400/5' : 'border-outline hover:border-emerald-400/30'}`}
                     >
                       <div className="flex items-center gap-3">
                         <IconComp className="w-4 h-4 text-emerald-400" />
                         <span className="text-[11px] font-bold">{opt.name} (+S/ {opt.price})</span>
                       </div>
                       {active && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                     </button>
                   );
                 })}
               </div>
            </div>

            {/* Resolution Section */}
            <div className="space-y-4">
               <h4 className="text-[10px] font-black text-on-surface-variant uppercase">Tratamiento de Imagen</h4>
               <div className="grid grid-cols-1 gap-2">
                 {RESOLUCION_OPTIONS.map(opt => {
                   const active = config.resolucion === opt.id;
                   return (
                     <button 
                       key={opt.id}
                       onClick={() => onConfigChange(prev => ({ ...prev, resolucion: opt.id }))}
                       className={`p-3 rounded-xl border-2 text-[11px] font-black transition-all text-left flex justify-between items-center ${active ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20' : 'border-outline hover:bg-outline/20'}`}
                     >
                       <span>{opt.name}</span>
                       <span className={active ? 'text-white/70' : 'text-on-surface-variant'}>{opt.price > 0 ? `+S/${opt.price}` : 'S/0'}</span>
                     </button>
                   );
                 })}
               </div>
            </div>

            {/* Graphics Section */}
            <div className="space-y-4">
               <h4 className="text-[10px] font-black text-on-surface-variant uppercase">Textos y Grafismo</h4>
               <div className="space-y-2">
                 {GRAFICOS_OPTIONS.map(opt => {
                   const active = config.graficos.includes(opt.id);
                   const IconComp = opt.id === 'watermark' ? ShieldCheck : Type;
                   return (
                     <button 
                       key={opt.id}
                       onClick={() => toggleMultiple('graficos', opt.id)}
                       className={`w-full p-3 rounded-xl border-2 flex items-center justify-between transition-all ${active ? 'border-on-surface bg-on-surface text-surface' : 'border-outline hover:border-on-surface/10'}`}
                     >
                        <div className="flex items-center gap-3">
                          <IconComp className="w-4 h-4" />
                          <span className="text-[11px] font-bold">{opt.name} (+S/ {opt.price})</span>
                        </div>
                        {active && <CheckCircle2 className="w-3 h-3" />}
                     </button>
                   );
                 })}
               </div>
            </div>
          </section>

          {/* Coupon */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-3">
            <h3 className="text-[10px] font-black text-primary uppercase flex items-center gap-2">
              <CheckCircle2 className={`w-3 h-3 ${pricing.isPromoValid ? 'text-emerald-500' : 'opacity-30'}`} />
              Cupón: VIDEOPROMO (-15%)
            </h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ingresar código" 
                className={`w-full bg-background border-2 rounded-xl px-4 py-3 text-xs font-bold outline-none transition-all uppercase ${pricing.isPromoValid ? 'border-emerald-500 text-emerald-500' : 'border-outline focus:border-primary'}`}
                value={promoCode}
                onChange={(e) => onPromoChange(e.target.value.toUpperCase())}
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30" />
            </div>
            {pricing.isPromoValid && (
              <p className="text-[10px] text-emerald-500 font-bold animate-pulse flex items-center gap-1">
                ¡Código Aplicado! (-15% OFF)
              </p>
            )}
          </section>
        </div>
      </div>

      {/* Persistent Summary Footer */}
      <footer className="fixed bottom-0 left-0 w-full z-50 bg-background/90 backdrop-blur-xl border-t border-outline pb-safe shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-on-surface-variant uppercase font-black tracking-widest mb-1">Inversión Final Sugerida</p>
            <div className="flex items-center gap-3">
              <span className="text-3xl sm:text-4xl font-black text-on-surface tracking-tighter">S/ {pricing.total.toFixed(2)}</span>
              {pricing.isPromoValid && <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded font-black italic">¡-15% APLICADO!</span>}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
              <div className="hidden md:block text-right">
                <p className="text-[9px] text-on-surface-variant font-black uppercase tracking-widest mb-0.5">Factor Tiempo</p>
                <div className="flex items-center justify-end gap-1.5">
                   <span className="text-[10px] font-black text-primary bg-primary/5 px-1.5 py-0.5 rounded leading-none italic">x{pricing.multValue.toFixed(2)}</span>
                   <span className="text-[10px] font-bold text-on-surface italic">{config.duracion} min</span>
                </div>
              </div>
             <button 
               onClick={() => setShowOrderSummary(true)} 
               className="px-8 py-4 bg-primary text-white font-black rounded-2xl flex items-center gap-2 active:scale-95 transition-all shadow-xl shadow-primary/20 hover:bg-primary-dark"
             >
               RESUMEN <ChevronRight className="w-5 h-5" />
             </button>
          </div>
        </div>
      </footer>

      {/* Detailed Order Summary Modal */}
      <AnimatePresence>
        {showOrderSummary && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowOrderSummary(false)} className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
             <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }} 
               animate={{ opacity: 1, scale: 1, y: 0 }} 
               exit={{ opacity: 0, scale: 0.9, y: 20 }} 
               className="relative w-full max-w-lg bg-surface border border-outline rounded-[2.5rem] p-8 shadow-2xl overflow-hidden"
             >
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-3xl font-black text-on-surface tracking-tighter uppercase leading-none">Tu Cotización <br/><span className="text-primary italic">Progresiva.</span></h3>
                  </div>
                  <button onClick={() => setShowOrderSummary(false)} className="p-2 hover:bg-outline/20 rounded-full transition-colors"><X className="w-6 h-6" /></button>
                </div>
                
                <div className="space-y-4 bg-background/50 p-6 rounded-3xl border border-outline mb-8 max-h-[50vh] overflow-y-auto">
                    <div className="flex justify-between items-center pb-3 border-b border-outline">
                      <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Subtotal Base</span>
                      <span className="text-sm font-black">S/ {pricing.baseTotal.toFixed(2)}</span>
                    </div>

                    <div className="space-y-2 py-2">
                       <p className="text-[9px] font-black text-primary uppercase">Desglose de Ítems</p>
                       {pricing.items.map((item, i) => (
                         <div key={i} className="flex justify-between items-center text-xs">
                           <span className="text-on-surface-variant font-medium">• {item.name}</span>
                           <span className="font-bold">S/ {item.price.toFixed(2)}</span>
                         </div>
                       ))}
                       <div className="flex justify-between items-center text-xs italic opacity-40">
                         <span>Setup Base</span>
                         <span>S/ {pricing.setupFee.toFixed(2)}</span>
                       </div>
                    </div>

                    <div className="flex justify-between pt-4 border-t border-outline items-center">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase text-on-surface-variant">Multiplicador de Tiempo ({config.duracion} min)</span>
                        <span className="text-[9px] text-on-surface-variant/60 font-medium italic">Curva lineal 1.0x - 2.0x (30m)</span>
                      </div>
                      <span className="text-sm font-black text-primary italic">x {pricing.multValue.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between items-center p-2 border-t border-outline">
                       <span className="text-[10px] font-black uppercase text-on-surface-variant">Subtotal Estimado</span>
                       <span className="text-sm font-bold">S/ {pricing.subtotalVideo.toFixed(2)}</span>
                    </div>

                    {pricing.isPromoValid && (
                      <div className="flex justify-between items-center p-4 bg-emerald-500/10 rounded-2xl text-emerald-500 border border-emerald-500/20">
                        <span className="text-[10px] font-black uppercase flex items-center gap-2"><CheckCircle2 className="w-4 h-4" />Descuento Promo (-15%)</span>
                        <span className="text-sm font-black">- S/ {pricing.discount.toFixed(2)}</span>
                      </div>
                    )}
                </div>

                <div className="flex flex-col gap-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[9px] font-black text-on-surface-variant uppercase mb-1">Inversión Final Sugerida</p>
                      <p className="text-5xl font-black text-primary tracking-tighter leading-none">S/ {pricing.total.toFixed(2)}</p>
                    </div>
                    <button 
                      onClick={shareToWhatsApp}
                      className="px-8 py-5 bg-primary text-white font-black rounded-2xl flex items-center gap-2 shadow-xl shadow-primary/30 active:scale-95"
                    >
                      SOLICITAR A LUIS <Rocket className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-[9px] text-on-surface-variant italic text-center font-medium">
                    * Los precios pueden ajustarse tras revisión de materiales brutos.
                  </p>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
