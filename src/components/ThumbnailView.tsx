import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  X, 
  Rocket, 
  Sparkles, 
  Maximize, 
  User, 
  Clock, 
  Eye, 
  CheckCircle2, 
  ChevronRight, 
  ReceiptText,
  Search,
  PenTool,
  Sun
} from 'lucide-react';
import { InteractiveTooltip } from './InteractiveTooltip';
import { 
  IA_CALIDAD_THUMBNAIL, 
  COMPOSICION_THUMBNAIL, 
  LOGISTICA_THUMBNAIL,
  THUMBNAIL_PACKAGES,
  ThumbnailConfigState 
} from '../types';

interface ThumbnailViewProps {
  promoCode: string;
  onPromoChange: (code: string) => void;
  config: ThumbnailConfigState;
  onConfigChange: React.Dispatch<React.SetStateAction<ThumbnailConfigState>>;
}

export const ThumbnailView: React.FC<ThumbnailViewProps> = ({ promoCode, onPromoChange, config, onConfigChange }) => {
  const [showOrderSummary, setShowOrderSummary] = useState(false);

  const calculateTotal = (cfg: ThumbnailConfigState) => {
    let base = 5; // Setup Base S/ 5
    cfg.iaCalidad.forEach(id => {
      const opt = IA_CALIDAD_THUMBNAIL.find(o => o.id === id);
      if (opt) base += opt.price;
    });
    cfg.composicionArte.forEach(id => {
      const opt = COMPOSICION_THUMBNAIL.find(o => o.id === id);
      if (opt) base += opt.price;
    });
    cfg.entregaLogistica.forEach(id => {
      const opt = LOGISTICA_THUMBNAIL.find(o => o.id === id);
      if (opt) base += opt.price;
    });
    const revCost = Math.max(0, (cfg.revisiones - 1) * 5);
    base += revCost;
    return base;
  };

  const pricing = useMemo(() => {
    const baseTotal = calculateTotal(config);
    const items: { name: string; price: number }[] = [];

    config.iaCalidad.forEach(id => {
      const opt = IA_CALIDAD_THUMBNAIL.find(o => o.id === id);
      if (opt) items.push({ name: opt.name, price: opt.price });
    });

    config.composicionArte.forEach(id => {
      const opt = COMPOSICION_THUMBNAIL.find(o => o.id === id);
      if (opt) items.push({ name: opt.name, price: opt.price });
    });

    config.entregaLogistica.forEach(id => {
      const opt = LOGISTICA_THUMBNAIL.find(o => o.id === id);
      if (opt) items.push({ name: opt.name, price: opt.price });
    });

    const revCost = Math.max(0, (config.revisiones - 1) * 5);
    if (revCost > 0) items.push({ name: `${config.revisiones - 1} Revisiones Adicionales`, price: revCost });

    const isPromoValid = promoCode === 'VIDEOPROMO';
    const discount = isPromoValid ? baseTotal * 0.15 : 0;
    const total = baseTotal - discount;

    const setupFee = 5; // Fixed setup fee

    return { total, items, discount, isPromoValid, baseTotal, setupFee };
  }, [config, promoCode]);

  const toggleMultiple = (field: 'iaCalidad' | 'composicionArte' | 'entregaLogistica', id: string) => {
    onConfigChange(prev => ({
      ...prev,
      [field]: (prev[field] as string[]).includes(id) 
        ? (prev[field] as string[]).filter(item => item !== id) 
        : [...(prev[field] as string[]), id]
    }));
  };

  const applyPackage = (pkgId: string) => {
    const pkg = THUMBNAIL_PACKAGES.find(p => p.id === pkgId);
    if (pkg) {
      onConfigChange({
        iaCalidad: pkg.config.iaCalidad || [],
        composicionArte: pkg.config.composicionArte || [],
        entregaLogistica: pkg.config.entregaLogistica || [],
        revisiones: pkg.config.revisiones || 1,
        promoCode: promoCode
      });
    }
  };

  const shareToWhatsApp = () => {
    const activePkg = THUMBNAIL_PACKAGES.find(p => p.price === pricing.total);
    const title = activePkg ? activePkg.name : 'Miniatura Pro Personalizada';
    const text = `¡Hola Luis! 👋 He cotizado un servicio de ${title}. 
📌 Resumen Detallado:
- Subtotal Base: S/ ${pricing.baseTotal.toFixed(2)}
- Descuento Promo: ${pricing.isPromoValid ? '-S/ ' + pricing.discount.toFixed(2) : 'Ninguno'}
🚀 Total Final: S/ ${pricing.total.toFixed(2)}

Servicios: ${pricing.items.map(i => i.name).join(', ')}`;
    window.open(`https://wa.me/51915978491?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-32">
      {/* Header section (ADN Video) */}
      <div className="bg-surface rounded-bento-lg p-6 border border-outline relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-1 uppercase italic text-on-surface">Diseño de <span className="text-secondary not-italic underline decoration-secondary/20">Miniaturas Pro.</span></h2>
          <p className="text-on-surface-variant text-[11px] max-w-sm font-bold uppercase tracking-widest opacity-80">Arquitectura de Clics y Alta Retención</p>
        </div>
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl opacity-50" />
      </div>

      {/* Presets Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {THUMBNAIL_PACKAGES.map(pkg => (
          <button 
            key={pkg.id} 
            onClick={() => applyPackage(pkg.id)}
            className="bg-surface p-4 rounded-2xl border border-outline hover:border-secondary transition-all text-left group relative overflow-hidden active:scale-95"
          >
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 group-hover:text-secondary transition-all">
              <Sparkles className="w-4 h-4" />
            </div>
            <h4 className="text-[10px] font-black text-on-surface-variant uppercase mb-1">{pkg.name}</h4>
            <div className="text-lg font-black text-on-surface">S/ {pkg.price}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* IA & Calidad */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <Eye className="w-5 h-5 text-secondary animate-pulse" />
              <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">01. IA & CALIDAD EXTREMA</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {IA_CALIDAD_THUMBNAIL.map((option) => {
                const active = config.iaCalidad.includes(option.id);
                const IconComp = option.id === 'upscaling' ? Maximize : (option.id === 'recorte' ? User : (option.id === 'retoque' ? Sparkles : Sun));
                return (
                  <button 
                    key={option.id}
                    onClick={() => toggleMultiple('iaCalidad', option.id)}
                    className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all group ${active ? 'border-secondary bg-secondary/5' : 'border-outline hover:border-secondary/30'}`}
                  >
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-bold flex items-center gap-2">
                        {option.name}
                        <InteractiveTooltip 
                          icon={<IconComp className="w-5 h-5" />}
                          title={option.name}
                          description={option.description}
                          animationClass="animate-expand-glow"
                        />
                      </span>
                      <span className="text-[10px] text-on-surface-variant">S/ {option.price}</span>
                    </div>
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${active ? 'bg-secondary border-secondary text-white' : 'border-outline'}`}>
                      {active && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Composición y Arte */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <PenTool className="w-5 h-5 text-blue-400" />
              <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">02. COMPOSICIÓN Y NARRATIVA</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {COMPOSICION_THUMBNAIL.map((option) => {
                const active = config.composicionArte.includes(option.id);
                return (
                  <button
                    key={option.id}
                    onClick={() => toggleMultiple('composicionArte', option.id)}
                    className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all group ${active ? 'border-blue-400 bg-blue-400/5' : 'border-outline hover:border-blue-400/30'}`}
                  >
                     <div className="flex flex-col text-left">
                        <span className="text-sm font-bold flex items-center gap-2">
                          {option.name}
                          <InteractiveTooltip 
                            icon={<Zap className="w-5 h-5" />}
                            title={option.name}
                            description={option.description}
                            animationClass="animate-writing-glow"
                          />
                        </span>
                        <span className="text-[10px] text-on-surface-variant">S/ {option.price}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${active ? 'bg-blue-400 border-blue-400 text-white' : 'border-outline'}`}>
                        {active && <CheckCircle2 className="w-3 h-3" />}
                      </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Entrega y revisiones */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <Clock className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">03. LOGÍSTICA</h3>
            </div>

            <div className="space-y-4">
              {LOGISTICA_THUMBNAIL.map((option) => {
                const active = config.entregaLogistica.includes(option.id);
                return (
                  <button 
                    key={option.id}
                    onClick={() => toggleMultiple('entregaLogistica', option.id)}
                    className={`w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all ${active ? 'border-emerald-400 bg-emerald-400/5' : 'border-outline hover:border-emerald-400/30'}`}
                  >
                     <div className="flex flex-col text-left">
                        <span className="text-[11px] font-bold">{option.name} (+S/ {option.price})</span>
                        <span className="text-[9px] text-on-surface-variant italic">{option.description}</span>
                     </div>
                     {active && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-outline">
               <div className="flex items-center justify-between bg-background/50 p-4 rounded-2xl border-2 border-outline">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-on-surface uppercase">Revisiones</span>
                    <span className="text-[9px] text-on-surface-variant italic leading-none">1ra Gratis / +S/ 5</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => onConfigChange(prev => ({ ...prev, revisiones: Math.max(1, prev.revisiones - 1) }))} className="w-7 h-7 rounded-lg border border-outline hover:bg-white/5 flex items-center justify-center font-bold">-</button>
                    <span className="font-bold text-secondary text-sm">{config.revisiones}</span>
                    <button onClick={() => onConfigChange(prev => ({ ...prev, revisiones: Math.min(5, prev.revisiones + 1) }))} className="w-7 h-7 rounded-lg border border-outline hover:bg-white/5 flex items-center justify-center font-bold text-secondary">+</button>
                  </div>
               </div>
            </div>
          </section>

          {/* Coupon */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-3">
            <h3 className="text-[10px] font-black text-secondary uppercase flex items-center gap-2">
              <CheckCircle2 className={`w-3 h-3 ${pricing.isPromoValid ? 'text-emerald-500' : 'opacity-30'}`} />
              Cupón Activo (-15%)
            </h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ingresar código" 
                className={`w-full bg-background border-2 rounded-xl px-4 py-3 text-xs font-bold outline-none transition-all uppercase ${pricing.isPromoValid ? 'border-emerald-500 text-emerald-500' : 'border-outline focus:border-secondary'}`}
                value={promoCode}
                onChange={(e) => onPromoChange(e.target.value.toUpperCase())}
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30" />
            </div>
          </section>
        </div>
      </div>

      {/* Footer (ADN Video) */}
      <footer className="fixed bottom-0 left-0 w-full z-50 bg-background/90 backdrop-blur-xl border-t border-outline pb-safe shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-on-surface-variant uppercase font-black tracking-widest mb-1">Inversión Final Sugerida</p>
            <div className="flex items-center gap-3">
              <span className="text-3xl sm:text-4xl font-black text-on-surface tracking-tighter">S/ {pricing.total.toFixed(2)}</span>
              {pricing.isPromoValid && <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded font-black italic">¡-15% APLICADO!</span>}
            </div>
          </div>
          
          <button 
            onClick={() => setShowOrderSummary(true)} 
            className="px-8 py-4 bg-secondary text-white font-black rounded-2xl flex items-center gap-2 active:scale-95 transition-all shadow-xl shadow-secondary/20 hover:bg-secondary-dark"
          >
            RESUMEN <ChevronRight className="w-5 h-5" />
          </button>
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
                  <h3 className="text-3xl font-black text-on-surface tracking-tighter uppercase leading-none">Tu Cotización <br/><span className="text-secondary italic">Miniatura.</span></h3>
                  <button onClick={() => setShowOrderSummary(false)} className="p-2 hover:bg-outline/20 rounded-full transition-colors"><X className="w-6 h-6" /></button>
                </div>
                
                <div className="space-y-4 bg-background/50 p-6 rounded-3xl border border-outline mb-8 max-h-[50vh] overflow-y-auto">
                    <div className="flex justify-between items-center pb-3 border-b border-outline">
                      <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Servicios Base</span>
                      <span className="text-sm font-black">S/ {pricing.baseTotal.toFixed(2)}</span>
                    </div>

                    <div className="space-y-1.5 py-2">
                       <p className="text-[9px] font-black text-secondary uppercase">Desglose Técnico</p>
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
                      <p className="text-5xl font-black text-secondary tracking-tighter leading-none">S/ {pricing.total.toFixed(2)}</p>
                    </div>
                    <button 
                      onClick={shareToWhatsApp}
                      className="px-8 py-5 bg-secondary text-white font-black rounded-2xl flex items-center gap-2 shadow-xl shadow-secondary/30 active:scale-95"
                    >
                      SOLICITAR A LUIS <Rocket className="w-5 h-5" />
                    </button>
                  </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
