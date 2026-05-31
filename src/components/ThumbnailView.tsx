import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  X, 
  Rocket, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight,
  Sparkle,
  Plus,
  Minus,
  Clock,
  ShieldCheck,
  PackageCheck
} from 'lucide-react';
import { 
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

  // Dynamically compute the delivery options for the currently selected package
  const deliveryOptions = useMemo(() => {
    if (config.packageId === 'starter') {
      return [
        { id: '5-days', label: 'Estándar', days: 5, price: 0 },
        { id: '3-days', label: 'Rápida', days: 3, price: 3 },
        { id: '1-day', label: 'Urgente', days: 1, price: 5 }
      ];
    } else if (config.packageId === 'creator') {
      return [
        { id: '4-days', label: 'Estándar', days: 4, price: 0 },
        { id: '2-days', label: 'Rápida', days: 2, price: 3 },
        { id: '1-day', label: 'Urgente', days: 1, price: 4 }
      ];
    } else { // viral
      return [
        { id: '3-days', label: 'Estándar', days: 3, price: 0 },
        { id: '1-day', label: 'Urgente', days: 1, price: 3 }
      ];
    }
  }, [config.packageId]);

  // Compute pricing
  const pricing = useMemo(() => {
    const activePkg = THUMBNAIL_PACKAGES.find(p => p.id === config.packageId) || THUMBNAIL_PACKAGES[0];
    const baseTotal = activePkg.price; // 0 for starter, 8 for creator, 12 for viral
    
    // Revisiones adicionales cost S/ 2.00 each
    const revisionsCost = (config.extraRevisiones || 0) * 2;
    
    // Find delivery cost and days from dynamic deliveryOptions
    const activeDeliveryOpt = deliveryOptions.find(o => o.id === config.deliveryTime) || deliveryOptions[0];
    const deliveryCost = activeDeliveryOpt.price;
    const deliveryDays = activeDeliveryOpt.days;

    const total = baseTotal + revisionsCost + deliveryCost;
    
    const isStarterOffer = activePkg.id === 'starter';
    const normalBase = isStarterOffer ? 5 : baseTotal;
    const originalTotal = normalBase + revisionsCost + deliveryCost;
    const discount = isStarterOffer ? 5 : 0;

    const items = [
      { name: `${activePkg.name} (Base)`, price: baseTotal }
    ];

    if (config.extraRevisiones && config.extraRevisiones > 0) {
      items.push({ 
        name: `${config.extraRevisiones} Revision${config.extraRevisiones > 1 ? 'es' : 'ón'} Adicional${config.extraRevisiones > 1 ? 'es' : ''}`, 
        price: revisionsCost 
      });
    }

    if (activeDeliveryOpt.price > 0) {
      const label = `Envío ${activeDeliveryOpt.label} (${activeDeliveryOpt.days} día${activeDeliveryOpt.days > 1 ? 's' : ''})`;
      items.push({ name: label, price: deliveryCost });
    }

    return { 
      total, 
      originalTotal, 
      items, 
      discount, 
      baseTotal, 
      revisionsCost, 
      deliveryCost, 
      deliveryDays, 
      isStarterOffer,
      deliveryLabel: activeDeliveryOpt.label 
    };
  }, [config, deliveryOptions]);

  const selectPackage = (pkgId: string) => {
    onConfigChange(prev => {
      let defaultDelivery: '5-days' | '4-days' | '3-days' | '2-days' | '1-day' = '5-days';
      if (pkgId === 'creator') defaultDelivery = '4-days';
      if (pkgId === 'viral') defaultDelivery = '3-days';
      
      return {
        ...prev,
        packageId: pkgId,
        deliveryTime: defaultDelivery
      };
    });
  };

  const incrementRevisions = () => {
    onConfigChange(prev => ({
      ...prev,
      extraRevisiones: (prev.extraRevisiones || 0) + 1
    }));
  };

  const decrementRevisions = () => {
    onConfigChange(prev => ({
      ...prev,
      extraRevisiones: Math.max(0, (prev.extraRevisiones || 0) - 1)
    }));
  };

  const changeDeliveryTime = (time: '5-days' | '4-days' | '3-days' | '2-days' | '1-day') => {
    onConfigChange(prev => ({
      ...prev,
      deliveryTime: time
    }));
  };

  const shareToWhatsApp = () => {
    const activePkg = THUMBNAIL_PACKAGES.find(p => p.id === config.packageId) || THUMBNAIL_PACKAGES[0];
    const deliveryLabel = `${pricing.deliveryLabel} (${pricing.deliveryDays} día${pricing.deliveryDays > 1 ? 's' : ''})`;
        
    const isStarter = activePkg.id === 'starter';
        
    let text = `¡Hola Luis! 👋 Deseo solicitar el diseño de una Miniatura Pro.

📌 Paquete: ${activePkg.name}
📌 Plazo de Entrega: ${deliveryLabel}
📌 Revisiones Adicionales: ${(config.extraRevisiones || 0)} revisión(es) adicionales

💵 Resumen de Cotización:
- Valor de Paquete: ${isStarter ? 'S/ 0.00 (Gratis - Oferta)' : `S/ ${activePkg.price.toFixed(2)}`}
- Revisiones Extra: S/ ${pricing.revisionsCost.toFixed(2)}
- Tiempo de Entrega: S/ ${pricing.deliveryCost.toFixed(2)}`;

    if (isStarter) {
      text += `\n- Descuento Oferta Starter: -S/ 5.00`;
    }

    text += `\n🚀 Total Final: S/ ${pricing.total.toFixed(2)}

Detalles del Paquete solicitado:
"${activePkg.description}"`;

    window.open(`https://wa.me/51915978491?text=${encodeURIComponent(text)}`, '_blank');
  };

  const activePkg = THUMBNAIL_PACKAGES.find(p => p.id === config.packageId) || THUMBNAIL_PACKAGES[0];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-32">
      {/* Header section */}
      <div className="bg-surface rounded-bento-lg p-6 border border-outline relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-1 uppercase italic text-on-surface">
            Diseño de <span className="text-secondary not-italic underline decoration-secondary/20 font-black">Miniaturas Pro.</span>
          </h2>
          <p className="text-on-surface-variant text-[11px] max-w-sm font-bold uppercase tracking-widest opacity-80">
            Arquitectura de Clics y Alta Retención para YouTube
          </p>
        </div>
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl opacity-50" />
      </div>

      {/* Banner de Oferta de Tiempo Limitado */}
      <div className="bg-gradient-to-r from-teal-600/10 via-emerald-600/15 to-teal-600/10 border border-emerald-500/30 rounded-3xl p-5 text-center relative overflow-hidden shadow-[0_0_20px_rgba(16,185,129,0.05)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.1),transparent_70%)] animate-pulse" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-4">
          <span className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-black text-[9px] tracking-widest px-3 py-1.5 rounded-full uppercase shadow-[0_0_15px_rgba(16,185,129,0.3)] animate-pulse">
            OFERTA ESPECIAL
          </span>
          <div className="text-center md:text-left">
            <h4 className="text-sm font-black text-white uppercase tracking-wider leading-none mb-1">
              ¡PAQUETE STARTER GRATIS (S/ 0.00)!
            </h4>
            <p className="text-[10px] text-on-surface-variant font-bold leading-normal">
              Prueba la calidad de mi trabajo sin costo alguno con el Paquete Starter (Precio normal S/ 5.00). O selecciona un plan Creator o Viral diseñado para retener al 100% de tu audiencia.
            </p>
          </div>
        </div>
      </div>

      {/* Packages Columns / Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {THUMBNAIL_PACKAGES.map((pkg) => {
          const isSelected = config.packageId === pkg.id;
          
          let cardStyle = "border-outline bg-surface";
          let badgeText = "ESTRELLA BÁSICO";
          let badgeColor = "bg-neutral-800 text-neutral-300";
          
          if (pkg.id === 'creator') {
            cardStyle = isSelected 
              ? "border-secondary bg-secondary/5 shadow-[0_0_30px_rgba(245,158,11,0.15)] ring-1 ring-secondary/50" 
              : "border-outline hover:border-secondary/50 bg-surface";
            badgeText = "MÁS COTIZADO";
            badgeColor = "bg-secondary text-white";
          } else if (pkg.id === 'viral') {
            cardStyle = isSelected 
              ? "border-amber-500/80 bg-gradient-to-br from-amber-500/5 to-red-500/10 shadow-[0_0_40px_rgba(245,158,11,0.2)] ring-1 ring-amber-500/50" 
              : "border-outline hover:border-amber-500/50 bg-gradient-to-br from-surface to-red-500/5";
            badgeText = "MÁXIMO CONVERTIDOR";
            badgeColor = "bg-gradient-to-r from-amber-500 to-red-500 text-white font-black";
          } else if (pkg.id === 'starter') {
            cardStyle = isSelected
              ? "border-emerald-500 bg-emerald-500/5 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
              : "border-outline hover:border-emerald-500/50 bg-surface";
            badgeText = "¡PRUEBA GRATUITA!";
            badgeColor = "bg-emerald-500 text-white animate-pulse";
          } else if (isSelected) {
            cardStyle = "border-on-surface/50 bg-on-surface/5 shadow-[0_0_20px_rgba(255,255,255,0.05)]";
          }

          const getBullets = (id: string) => {
            if (id === 'starter') {
              return [
                "1 miniatura con diseño limpio y profesional",
                "Sin variantes de diseño",
                "Sin revisiones extra incluidas",
                "Tiempo de entrega estándar: 5 días"
              ];
            } else if (id === 'creator') {
              return [
                "1 miniatura con diseño limpio y profesional",
                "2 variantes de diseño para elegir la mejor",
                "2 revisiones completamente incluidas",
                "Tiempo de entrega estándar: 4 días"
              ];
            } else {
              return [
                "Todo lo del paquete Creator",
                "2 variantes de diseño incluidas",
                "2 revisiones completamente incluidas",
                "Archivo fuente editable (Canva/PSD)",
                "Tiempo de entrega estándar: 3 días"
              ];
            }
          };

          return (
            <div 
              key={pkg.id} 
              onClick={() => selectPackage(pkg.id)}
              className={`p-6 rounded-[2rem] border-2 flex flex-col justify-between cursor-pointer transition-all duration-300 relative group overflow-hidden ${cardStyle} ${isSelected ? 'scale-[1.02]' : 'hover:scale-[1.01]'}`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-all">
                <Sparkle className="w-16 h-16 text-secondary" />
              </div>

              <div className="relative z-10 space-y-4">
                <div className="flex justify-between items-start">
                  <span className={`text-[8px] font-black tracking-widest px-2.5 py-1 rounded-full uppercase ${badgeColor}`}>
                    {badgeText}
                  </span>
                  
                  {isSelected && (
                    <span className="p-1 rounded-full bg-secondary text-white">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-black text-on-surface tracking-tight uppercase leading-none mb-1">
                    {pkg.name}
                  </h3>
                  <p className="text-[11px] leading-relaxed text-on-surface-variant min-h-[50px] font-medium">
                    {pkg.description}
                  </p>
                </div>

                <div className="border-t border-outline/50 pt-4 pb-2 space-y-2">
                  <p className="text-[9px] font-black text-secondary tracking-widest uppercase">Detalles Incluidos:</p>
                  <ul className="space-y-1.5">
                    {getBullets(pkg.id).map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                        <span className="text-on-surface-variant font-medium text-[11px] leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative z-10 border-t border-outline/50 pt-4 mt-6 flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-black text-on-surface-variant/60 uppercase block">Inversión Base:</span>
                  <div className="flex items-center gap-2">
                    {pkg.id === 'starter' ? (
                      <>
                        <span className="text-3xl font-black text-secondary">Gratis</span>
                        <span className="text-xs font-bold line-through text-on-surface-variant/50">
                          S/ 5.00
                        </span>
                      </>
                    ) : (
                      <span className="text-3xl font-black text-secondary">
                        S/ {pkg.price.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
                
                {pkg.id === 'starter' && (
                  <span className="text-[9.5px] bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full font-black uppercase tracking-wider animate-pulse">
                    ¡OFERTA!
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* CUSTOMIZATION OPTIONS BOARD */}
      <div className="bg-surface rounded-bento-lg p-6 border border-outline relative overflow-hidden space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1.5 h-6 bg-secondary rounded-full" />
          <h3 className="text-xl font-black text-on-surface uppercase tracking-tight">
            Personaliza tu Miniatura <span className="text-secondary italic">({activePkg.name})</span>
          </h3>
          <span className="bg-neutral-800 text-neutral-300 text-[8px] font-black tracking-widest px-2 py-0.5 rounded-full uppercase ml-auto">
            OPCIONES ADICIONALES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Section 1: Extra Revisions */}
          <div className="p-5 rounded-3xl bg-background/50 border border-outline/50 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <h4 className="text-xs font-black text-on-surface uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-secondary" />
                  Añadir Revisiones Extra
                </h4>
                <span className="bg-secondary/10 text-secondary text-[8px] font-black px-2 py-0.5 rounded-full uppercase">
                  S/ 2.00 c/u
                </span>
              </div>
              <p className="text-[10px] text-on-surface-variant leading-relaxed font-semibold">
                Cada revisión adicional garantiza cambios meticulosos de color, jerarquía o composición para lograr el 100% de clics en tu contenido.
              </p>
            </div>

            <div className="flex items-center justify-between bg-surface/50 p-3 rounded-2xl border border-outline">
              <span className="text-xs font-bold text-on-surface-variant pl-1">
                Revisiones Adicionales:
              </span>
              <div className="flex items-center gap-3">
                <button 
                  onClick={decrementRevisions}
                  disabled={(config.extraRevisiones || 0) === 0}
                  className="w-8 h-8 rounded-full border border-outline/60 flex items-center justify-center hover:bg-outline/20 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-on-surface"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-base font-black text-on-surface min-w-[20px] text-center">
                  {config.extraRevisiones || 0}
                </span>
                <button 
                  onClick={incrementRevisions}
                  className="w-8 h-8 rounded-full border border-outline/60 flex items-center justify-center hover:bg-outline/20 active:scale-95 transition-all text-on-surface"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {(config.extraRevisiones || 0) > 0 && (
              <p className="text-[10px] text-secondary font-black italic text-right leading-none">
                + S/ {((config.extraRevisiones || 0) * 2).toFixed(2)}
              </p>
            )}
          </div>

          {/* Section 2: Faster Delivery Speed */}
          <div className="p-5 rounded-3xl bg-background/50 border border-outline/50 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <h4 className="text-xs font-black text-on-surface uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-secondary" />
                  Reducir Tiempo de Entrega
                </h4>
              </div>
              <p className="text-[10px] text-on-surface-variant leading-relaxed font-semibold">
                ¿Tienes un lanzamiento programado? Adelanta la producción para obtener tu miniatura de alto impacto antes que la competencia.
              </p>
            </div>

            <div className={`grid gap-2 ${deliveryOptions.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {deliveryOptions.map((opt) => {
                const isOptSelected = config.deliveryTime === opt.id;
                
                // Color choices based on index or level
                let borderSelectedClass = "border-secondary bg-secondary/5 font-black text-secondary";
                let textAccentClass = "text-secondary font-black";
                let iconEl = null;

                if (opt.label === 'Rápida') {
                  iconEl = <Zap className={`w-3 h-3 ${isOptSelected ? 'text-secondary' : 'text-on-surface-variant/70'}`} />;
                } else if (opt.label === 'Urgente') {
                  borderSelectedClass = "border-amber-500 bg-amber-500/10 font-black text-amber-500";
                  textAccentClass = "text-amber-500 font-black";
                  iconEl = <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />;
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => changeDeliveryTime(opt.id as any)}
                    className={`py-3 px-1.5 rounded-2xl border text-center transition-all ${
                      isOptSelected
                        ? borderSelectedClass
                        : 'border-outline hover:bg-outline/20 font-bold text-on-surface-variant'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1">
                      {iconEl}
                      <p className="text-[10px] uppercase tracking-wide">{opt.label}</p>
                    </div>
                    <p className="text-xs font-black">{opt.days} {opt.days === 1 ? 'Día' : 'Días'}</p>
                    <p className={`text-[8px] opacity-75 mt-0.5 ${opt.price > 0 ? textAccentClass : ''}`}>
                      {opt.price > 0 ? `+S/ ${opt.price.toFixed(2)}` : 'S/ 0.00'}
                    </p>
                  </button>
                );
              })}
            </div>

            {pricing.deliveryCost > 0 && (
              <p className="text-[10px] text-secondary font-black italic text-right leading-none">
                + S/ {pricing.deliveryCost.toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Footer sticky bar */}
      <footer className="fixed bottom-0 left-0 w-full z-50 bg-background/90 backdrop-blur-xl border-t border-outline pb-safe shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-on-surface-variant uppercase font-black tracking-widest mb-1">
              Paquete Seleccionado: <span className="text-secondary">{activePkg.name}</span>
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-black text-secondary tracking-tighter">
                S/ {pricing.total.toFixed(2)}
              </span>
              {pricing.isStarterOffer && (
                <>
                  <span className="text-xs font-bold line-through text-on-surface-variant/60">
                    S/ {pricing.originalTotal.toFixed(2)}
                  </span>
                  <span className="text-[9px] bg-emerald-500/10 text-emerald-500 px-2.5 py-0.5 rounded font-black italic">
                    ¡AHORRA S/ 5.00!
                  </span>
                </>
              )}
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
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setShowOrderSummary(false)} 
              className="absolute inset-0 bg-background/90 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.9, y: 20 }} 
              className="relative w-full max-w-lg bg-surface border border-outline rounded-[2.5rem] p-8 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-black text-on-surface tracking-tighter uppercase leading-none">
                  Tu Cotización <br/>
                  <span className="text-secondary italic">Miniatura.</span>
                </h3>
                <button 
                  onClick={() => setShowOrderSummary(false)} 
                  className="p-2 hover:bg-outline/20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4 bg-background/50 p-6 rounded-3xl border border-outline mb-8 max-h-[50vh] overflow-y-auto">
                <div className="flex justify-between items-center pb-3 border-b border-outline">
                  <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">
                    Detalle del Pedido
                  </span>
                  <span className="text-sm font-black">
                    Inversión Normal
                  </span>
                </div>

                <div className="space-y-1.5 py-2">
                  <p className="text-[9px] font-black text-secondary uppercase flex items-center gap-1">
                    <PackageCheck className="w-3.5 h-3.5" />
                    Paquete Base Selección:
                  </p>
                  <div className="flex justify-between items-start text-xs text-on-surface font-semibold pl-3">
                    <span className="max-w-[70%]">• {activePkg.name}</span>
                    <span className="shrink-0">
                      {pricing.isStarterOffer ? 'Gratis (S/ 0.00)' : `S/ ${activePkg.price.toFixed(2)}`}
                    </span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant pl-3 leading-snug font-medium italic">
                    {activePkg.description}
                  </p>
                </div>

                {/* Extra revisions summary line */}
                {(config.extraRevisiones || 0) > 0 && (
                  <div className="space-y-1.5 border-t border-outline/30 pt-2">
                    <p className="text-[9px] font-black text-secondary uppercase">Revisiones Extras:</p>
                    <div className="flex justify-between items-start text-xs text-on-surface pl-3 font-semibold">
                      <span>• {(config.extraRevisiones || 0)} Revisión(es) Extra</span>
                      <span>S/ {pricing.revisionsCost.toFixed(2)}</span>
                    </div>
                  </div>
                )}

                {/* Delivery speed summary line */}
                <div className="space-y-1.5 border-t border-outline/30 pt-2">
                  <p className="text-[9px] font-black text-secondary uppercase">Plazo de Producción:</p>
                  <div className="flex justify-between items-start text-xs text-on-surface pl-3 font-semibold">
                    <span>
                      • Envío {pricing.deliveryLabel} ({pricing.deliveryDays} día{pricing.deliveryDays > 1 ? 's' : ''})
                    </span>
                    <span>{pricing.deliveryCost > 0 ? `S/ ${pricing.deliveryCost.toFixed(2)}` : 'S/ 0.00'}</span>
                  </div>
                </div>

                {pricing.isStarterOffer && (
                  <div className="flex justify-between items-center p-4 bg-emerald-500/10 rounded-2xl text-emerald-400 border border-emerald-500/20 mt-4">
                    <span className="text-[10px] font-black uppercase flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      Oferta Especial Starter Gratis
                    </span>
                    <span className="text-sm font-black">
                      - S/ 5.00
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[9px] font-black text-on-surface-variant uppercase mb-1">
                      Inversión Final Sugerida
                    </p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-5xl font-black text-secondary tracking-tighter leading-none">
                        S/ {pricing.total.toFixed(2)}
                      </p>
                      {pricing.isStarterOffer && (
                        <p className="text-sm font-bold line-through text-on-surface-variant/40">
                          S/ {pricing.originalTotal.toFixed(2)}
                        </p>
                      )}
                    </div>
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
