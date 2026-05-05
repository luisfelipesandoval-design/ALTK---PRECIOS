import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  X, 
  Rocket, 
  Monitor, 
  Smartphone, 
  Layers, 
  Sparkles,
  Zap,
  MonitorSmartphone,
  Expand,
  PenTool,
  CheckCircle2,
  ChevronRight,
  Search,
  ReceiptText
} from 'lucide-react';
import { InteractiveTooltip } from './InteractiveTooltip';
import { WebConfigState } from '../types';

interface WebViewProps {
  promoCode: string;
  onPromoChange: (code: string) => void;
  config: WebConfigState;
  onConfigChange: React.Dispatch<React.SetStateAction<WebConfigState>>;
}

export const WebView: React.FC<WebViewProps> = ({ promoCode, onPromoChange, config, onConfigChange }) => {
  const [showOrderSummary, setShowOrderSummary] = useState(false);

  const pricing = useMemo(() => {
    let base = 5; // Setup Base S/ 5
    const items: { name: string; price: number }[] = [
      { name: 'Landing Page (9 secciones)', price: 95 }
    ];
    base += 95;

    if (config.paginasExtras > 0) {
      const price = config.paginasExtras * 25;
      base += price;
      items.push({ name: `${config.paginasExtras} Páginas Extras`, price });
    }

    if (config.diasAdelanto > 0) {
      const price = config.diasAdelanto * 15;
      base += price;
      items.push({ name: `Adelanto de Entrega (${config.diasAdelanto} días)`, price });
    }

    if (config.revisionesExtras > 0) {
      const price = config.revisionesExtras * 10;
      base += price;
      items.push({ name: `${config.revisionesExtras} Revisiones Extras`, price });
    }

    if (config.upscalePhoto) {
      base += 15;
      items.push({ name: 'Upscaling Fotos IA', price: 15 });
    }
    if (config.upscaleVideo) {
      base += 30;
      items.push({ name: 'Upscaling Video IA', price: 30 });
    }
    if (config.genContentPhoto) {
      base += 10;
      items.push({ name: 'Generación Fotos AI', price: 10 });
    }
    if (config.genContentVideo) {
      base += 25;
      items.push({ name: 'Generación Video AI', price: 25 });
    }
    if (config.photoFill) {
      base += 5;
      items.push({ name: 'Photo-Fill AI', price: 5 });
    }
    if (config.mobileAdaptation) {
      base += 50;
      items.push({ name: 'Adaptación Móvil', price: 50 });
    }
    if (config.copywritingPro) {
      base += 10;
      items.push({ name: 'Copywriting Pro', price: 10 });
    }

    const baseTotal = base;
    const isPromoValid = promoCode === 'VIDEOPROMO';
    const discount = isPromoValid ? baseTotal * 0.15 : 0;
    const total = baseTotal - discount;

    return { total, items, discount, isPromoValid, baseTotal, setupFee: 5 };
  }, [config, promoCode]);

  const shareToWhatsApp = () => {
    const text = `¡Hola Luis! 👋 He cotizado un servicio de Diseño Web Pro. 
📌 Resumen Final:
- Subtotal Base: S/ ${pricing.baseTotal.toFixed(2)}
- Descuento Promo: ${pricing.isPromoValid ? '-S/ ' + pricing.discount.toFixed(2) : 'Ninguno'}
🚀 Total Final: S/ ${pricing.total.toFixed(2)}

Servicios incluidos: ${pricing.items.map(i => i.name).join(', ')}`;
    window.open(`https://wa.me/51915978491?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-32">
      {/* Header section (ADN Video) */}
      <div className="bg-surface rounded-bento-lg p-6 border border-outline relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-1 uppercase italic text-on-surface">Interfaz <span className="text-emerald-400 not-italic underline decoration-emerald-400/20">Web Pro.</span></h2>
          <p className="text-on-surface-variant text-[11px] max-w-sm font-bold uppercase tracking-widest opacity-80">Ingeniería de Conversión y Experiencia Digital</p>
        </div>
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-emerald-400/5 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Estructura y Entrega */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <Globe className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">01. ESTRUCTURA Y ENTREGA</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-background/50 p-4 rounded-2xl border-2 border-outline">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold flex items-center gap-2">Páginas Extras</span>
                    <span className="text-[10px] text-on-surface-variant">+ S/ 25 por página</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => onConfigChange(prev => ({ ...prev, paginasExtras: Math.max(0, prev.paginasExtras - 1) }))} className="w-8 h-8 rounded-lg border border-outline hover:bg-white/5 flex items-center justify-center font-bold">-</button>
                    <span className="font-bold text-emerald-400">{config.paginasExtras}</span>
                    <button onClick={() => onConfigChange(prev => ({ ...prev, paginasExtras: prev.paginasExtras + 1 }))} className="w-8 h-8 rounded-lg border border-outline hover:bg-white/5 flex items-center justify-center font-bold text-emerald-400">+</button>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-background/50 p-4 rounded-2xl border-2 border-outline">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold">Días de Adelanto</span>
                    <span className="text-[10px] text-on-surface-variant">+ S/ 15 por día</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => onConfigChange(prev => ({ ...prev, diasAdelanto: Math.max(0, prev.diasAdelanto - 1) }))} className="w-8 h-8 rounded-lg border border-outline hover:bg-white/5 flex items-center justify-center font-bold">-</button>
                    <span className="font-bold text-emerald-400">{config.diasAdelanto}</span>
                    <button onClick={() => onConfigChange(prev => ({ ...prev, diasAdelanto: prev.diasAdelanto + 1 }))} className="w-8 h-8 rounded-lg border border-outline hover:bg-white/5 flex items-center justify-center font-bold text-emerald-400">+</button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center justify-between bg-background/50 p-4 rounded-2xl border-2 border-outline h-full">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">Revisiones Extras</span>
                      <span className="text-[10px] text-on-surface-variant">+ S/ 10 por ronda</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => onConfigChange(prev => ({ ...prev, revisionesExtras: Math.max(0, prev.revisionesExtras - 1) }))} className="w-8 h-8 rounded-lg border border-outline hover:bg-white/5 flex items-center justify-center font-bold">-</button>
                      <span className="font-bold text-emerald-400">{config.revisionesExtras}</span>
                      <button onClick={() => onConfigChange(prev => ({ ...prev, revisionesExtras: prev.revisionesExtras + 1 }))} className="w-8 h-8 rounded-lg border border-outline hover:bg-white/5 flex items-center justify-center font-bold text-emerald-400">+</button>
                    </div>
                 </div>
              </div>
            </div>
          </section>

          {/* IA & Multimedia */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">02. IA & MULTIMEDIA ACTIVA</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {[
                 { id: 'upscalePhoto', name: 'IA Upscaling Foto', price: 15, icon: Monitor },
                 { id: 'upscaleVideo', name: 'IA Upscaling Video', price: 30, icon: MonitorSmartphone },
                 { id: 'genContentPhoto', name: 'IA Gen Fotos', price: 10, icon: Sparkles },
                 { id: 'genContentVideo', name: 'IA Gen Videos', price: 25, icon: Zap },
               ].map(opt => {
                 const active = config[opt.id as keyof WebConfigState];
                 return (
                  <button 
                    key={opt.id}
                    onClick={() => onConfigChange(prev => ({ ...prev, [opt.id]: !active }))}
                    className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all group ${active ? 'border-emerald-400 bg-emerald-400/5' : 'border-outline hover:border-emerald-400/30'}`}
                  >
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-bold flex items-center gap-2">
                        {opt.name}
                        <InteractiveTooltip 
                          icon={<opt.icon className="w-5 h-5" />}
                          title={opt.name}
                          description="Potencia tus visuales con inteligencia artificial avanzada."
                          animationClass="animate-expand-glow"
                        />
                      </span>
                      <span className="text-[10px] text-on-surface-variant">S/ {opt.price}</span>
                    </div>
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${active ? 'bg-emerald-400 border-emerald-400 text-white' : 'border-outline'}`}>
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
          {/* Capa de Valor */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <Layers className="w-5 h-5 text-secondary" />
              <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">03. CAPA DE VALOR</h3>
            </div>

            <div className="space-y-4">
               {[
                 { id: 'photoFill', name: 'Photo-Fill AI', price: 5, icon: Expand, desc: 'Expansión inteligente de imágenes para layouts.' },
                 { id: 'mobileAdaptation', name: 'Adaptación Móvil', price: 50, icon: MonitorSmartphone, desc: 'Responsive Design técnico para todo dispositivo.' },
                 { id: 'copywritingPro', name: 'Copywriting Pro', price: 10, icon: PenTool, desc: 'Textos de alta conversión por especialistas.' },
               ].map(opt => {
                 const active = config[opt.id as keyof WebConfigState];
                 return (
                  <button 
                    key={opt.id}
                    onClick={() => onConfigChange(prev => ({ ...prev, [opt.id]: !active }))}
                    className={`w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all ${active ? 'border-secondary bg-secondary/5' : 'border-outline hover:border-secondary/30'}`}
                  >
                     <div className="flex flex-col text-left">
                        <span className="text-[11px] font-bold flex items-center gap-2">
                          {opt.name} (+S/ {opt.price})
                          <InteractiveTooltip 
                            icon={<opt.icon className="w-5 h-5" />}
                            title={opt.name}
                            description={opt.desc}
                            animationClass={opt.id === 'mobileAdaptation' ? 'animate-device-toggle' : 'animate-float-pro'}
                          />
                        </span>
                        <span className="text-[9px] text-on-surface-variant italic">Refuerzo de jerarquía visual</span>
                     </div>
                     {active && <CheckCircle2 className="w-3 h-3 text-secondary" />}
                  </button>
                 );
               })}
            </div>
          </section>

          {/* Coupon */}
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-3">
            <h3 className="text-[10px] font-black text-emerald-400 uppercase flex items-center gap-2">
              <CheckCircle2 className={`w-3 h-3 ${pricing.isPromoValid ? 'text-emerald-500' : 'opacity-30'}`} />
              Cupón Activo (-15%)
            </h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ingresar código" 
                className={`w-full bg-background border-2 rounded-xl px-4 py-3 text-xs font-bold outline-none transition-all uppercase ${pricing.isPromoValid ? 'border-emerald-500 text-emerald-500' : 'border-outline focus:border-emerald-400'}`}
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
            <p className="text-[9px] text-on-surface-variant uppercase font-black tracking-widest mb-1">Presupuesto Web Estimado</p>
            <div className="flex items-center gap-3">
              <span className="text-3xl sm:text-4xl font-black text-on-surface tracking-tighter">S/ {pricing.total.toFixed(2)}</span>
              {pricing.isPromoValid && <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded font-black italic">¡-15% APLICADO!</span>}
            </div>
          </div>
          
          <button 
            onClick={() => setShowOrderSummary(true)} 
            className="px-8 py-4 bg-emerald-500 text-white font-black rounded-2xl flex items-center gap-2 active:scale-95 transition-all shadow-xl shadow-emerald-500/20 hover:bg-emerald-600"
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
                  <h3 className="text-3xl font-black text-on-surface tracking-tighter uppercase leading-none">Tu Cotización <br/><span className="text-emerald-400 italic">Web Pro.</span></h3>
                  <button onClick={() => setShowOrderSummary(false)} className="p-2 hover:bg-outline/20 rounded-full transition-colors"><X className="w-6 h-6" /></button>
                </div>
                
                <div className="space-y-4 bg-background/50 p-6 rounded-3xl border border-outline mb-8 max-h-[50vh] overflow-y-auto">
                    <div className="flex justify-between items-center pb-3 border-b border-outline">
                      <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Inversión Base (Landing)</span>
                      <span className="text-sm font-black">S/ {pricing.baseTotal.toFixed(2)}</span>
                    </div>

                    <div className="space-y-1.5 py-2">
                       <p className="text-[9px] font-black text-emerald-400 uppercase">Configuración de Proyecto</p>
                       {pricing.items.map((item, i) => (
                         <div key={i} className="flex justify-between items-center text-xs">
                           <span className="text-on-surface-variant font-medium">• {item.name}</span>
                           <span className="font-bold">S/ {item.price.toFixed(2)}</span>
                         </div>
                       ))}
                       <div className="flex justify-between items-center text-xs italic opacity-40">
                         <span>Gestión Base</span>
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
                      <p className="text-[9px] font-black text-on-surface-variant uppercase mb-1">Presupuesto Sugerido</p>
                      <p className="text-5xl font-black text-emerald-400 tracking-tighter leading-none">S/ {pricing.total.toFixed(2)}</p>
                    </div>
                    <button 
                      onClick={shareToWhatsApp}
                      className="px-8 py-5 bg-emerald-500 text-white font-black rounded-2xl flex items-center gap-2 shadow-xl shadow-emerald-400/30 active:scale-95"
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
