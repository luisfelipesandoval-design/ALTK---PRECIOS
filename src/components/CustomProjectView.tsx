import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wrench, 
  Sparkles, 
  Calendar, 
  DollarSign, 
  Link as LinkIcon, 
  MessageSquare, 
  Rocket, 
  X,
  Plus,
  ArrowRight,
  Info,
  Zap
} from 'lucide-react';
import { InteractiveTooltip } from './InteractiveTooltip';

interface CustomProjectViewProps {
  onBack: () => void;
}

export const CustomProjectView: React.FC<CustomProjectViewProps> = ({ onBack }) => {
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('100-500');
  const [deadline, setDeadline] = useState('');
  const [references, setReferences] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const budgetOptions = [
    { label: 'S/ 50 - S/ 100', value: '50-100' },
    { label: 'S/ 100 - S/ 500', value: '100-500' },
    { label: '+ S/ 500', value: '+500' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const budgetLabel = budgetOptions.find(o => o.value === budget)?.label || budget;
    
    const text = `¡Hola Luis! 👋 Tengo un Proyecto Especial fuera de las categorías estándar.
Descripción: ${description || 'No especificada'}
Presupuesto: ${budgetLabel}
Plazo: ${deadline || 'No especificado'}
Referencias: ${references || 'Ninguna'}`;

    window.open(`https://wa.me/51915978491?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="space-y-6 pb-20"
    >
      {/* Header Section */}
      <div className="bg-surface rounded-bento-lg p-8 border border-outline relative overflow-hidden group">
        <div className="relative z-10">
          <h2 className="text-5xl font-black tracking-tighter mb-2 uppercase italic text-on-surface">
            Proyecto <span className="text-primary not-italic underline decoration-primary/20">Personalizado.</span>
          </h2>
          <p className="text-on-surface-variant text-[11px] max-w-sm font-bold uppercase tracking-widest opacity-80">
            ¿Tu idea no encaja en las categorías? Cuéntamela aquí
          </p>
        </div>
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <Wrench className="absolute right-8 top-8 w-16 h-16 text-primary/10 group-hover:text-primary/20 group-hover:rotate-12 transition-all duration-700" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Section */}
        <div className="lg:col-span-8">
          <form onSubmit={handleSubmit} className="bg-surface rounded-3xl p-8 border border-outline space-y-8 shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-outline pb-4">
                <MessageSquare className="w-5 h-5 text-primary" />
                <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">01. Descripción del Proyecto</h3>
              </div>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ej: Un video institucional para la UCSP, un diseño de marca completo, una presentación interactiva, etc."
                className="w-full h-40 bg-background/50 border-2 border-outline rounded-2xl p-6 text-sm font-medium focus:border-primary outline-none transition-all resize-none placeholder:opacity-30"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-outline pb-4">
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">02. Presupuesto</h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {budgetOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setBudget(opt.value)}
                      className={`p-4 rounded-xl border-2 text-left transition-all flex justify-between items-center ${
                        budget === opt.value 
                          ? 'border-emerald-400 bg-emerald-400/5 text-emerald-400' 
                          : 'border-outline text-on-surface-variant hover:border-emerald-400/30'
                      }`}
                    >
                      <span className="text-sm font-bold">{opt.label}</span>
                      {budget === opt.value && <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-outline pb-4">
                  <Calendar className="w-5 h-5 text-secondary" />
                  <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">03. Plazo de Entrega</h3>
                </div>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full bg-background/50 border-2 border-outline rounded-2xl p-4 text-sm font-bold focus:border-secondary outline-none transition-all uppercase"
                />
                <div className="p-4 bg-secondary/5 rounded-xl border border-secondary/20 flex gap-3">
                  <Info className="w-4 h-4 text-secondary shrink-0" />
                  <p className="text-[10px] text-on-surface-variant leading-tight">
                    El plazo es referencial. Luis evaluará la viabilidad técnica para cumplir con tu fecha.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-outline pb-4">
                <LinkIcon className="w-5 h-5 text-blue-400" />
                <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic">04. Referencias y Links</h3>
              </div>
              <textarea
                value={references}
                onChange={(e) => setReferences(e.target.value)}
                placeholder="Pega aquí enlaces de Drive, YouTube o Pinterest que sirvan como inspiración."
                className="w-full h-24 bg-background/50 border-2 border-outline rounded-2xl p-6 text-sm font-medium focus:border-blue-400 outline-none transition-all resize-none placeholder:opacity-30"
              />
            </div>

            <div className="pt-8 flex justify-end">
              <button
                type="submit"
                className="px-12 py-5 bg-primary text-white font-black rounded-2xl flex items-center gap-3 active:scale-95 transition-all shadow-xl shadow-primary/20 hover:bg-primary-dark group"
              >
                ENVIAR SOLICITUD A LUIS <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </form>
        </div>

        {/* Info Column */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic border-b border-outline pb-4">Inversión Operativa</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-background/50 rounded-2xl border-2 border-outline">
                <div className="flex flex-col">
                  <span className="text-xs font-black text-on-surface">Setup Base</span>
                  <span className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Costo Operativo Inicial</span>
                </div>
                <span className="text-lg font-black text-primary">S/ 5.00</span>
              </div>
              <p className="text-[10px] text-on-surface-variant italic leading-relaxed text-center">
                * Este cargo es fijo para garantizar la reserva de tiempo y recursos técnicos.
              </p>
            </div>
          </section>

          <section className="bg-surface rounded-3xl p-6 border border-outline space-y-6">
            <h3 className="text-xs font-black tracking-widest text-on-surface uppercase italic border-b border-outline pb-4">Beneficios VIP</h3>
            <div className="space-y-4">
              {[
                { title: 'Tratamiento Directo', desc: 'Atención personalizada de Luis.', icon: Sparkles, color: 'text-secondary' },
                { title: 'Prioridad Técnica', desc: 'Tu proyecto entra primero en cola.', icon: Zap, color: 'text-primary' },
                { title: 'Ilimitado', desc: 'Sin restricciones de categorías.', icon: Plus, color: 'text-emerald-400' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-3 rounded-2xl hover:bg-white/5 transition-colors group">
                  <div className={`w-10 h-10 rounded-xl bg-surface border border-outline flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform shadow-sm`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-on-surface uppercase">{item.title}</h4>
                    <p className="text-[10px] text-on-surface-variant">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
};
