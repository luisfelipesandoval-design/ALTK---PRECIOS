import React from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, Image, Zap, Plus, ArrowRight, Globe, Wrench } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  color: string;
  isCustom?: boolean;
  badge?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, onClick, color, isCustom, badge }) => {
  const glowColors: Record<string, string> = {
    'primary': 'rgba(129, 138, 248, 0.4)',
    'secondary': 'rgba(245, 158, 11, 0.4)',
    'emerald-500': 'rgba(16, 185, 129, 0.4)',
    'purple-500': 'rgba(168, 85, 247, 0.4)'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{ '--glow-color': glowColors[color] } as React.CSSProperties}
      className={`group relative bg-surface border rounded-bento-lg p-8 text-left transition-all duration-300 service-card-lift overflow-hidden ${
        isCustom ? 'border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.1)]' : 'border-outline'
      }`}
    >
      {badge && (
        <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-black text-[9px] tracking-widest px-3 py-1 rounded-full uppercase shadow-[0_0_15px_rgba(239,68,68,0.5)] z-20 animate-pulse border border-white/20">
          {badge}
        </div>
      )}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-${color}/20 transition-colors`} />
      <div className="relative z-10 flex flex-col h-full gap-6">
        <div className={`w-14 h-14 bg-surface border border-outline rounded-2xl flex items-center justify-center text-${color} shadow-sm group-hover:bg-${color} group-hover:text-white transition-all duration-500`}>
          {icon}
        </div>
        <div>
          <h3 className={`text-2xl font-bold mb-2 tracking-tight transition-colors ${isCustom ? 'text-purple-500 group-hover:text-purple-400' : 'text-on-surface group-hover:text-primary'}`}>
            {title}
          </h3>
          <p className="text-on-surface-variant text-sm leading-relaxed">{description}</p>
        </div>
        <div className={`mt-auto flex items-center gap-2 text-xs font-bold tracking-widest uppercase group-hover:gap-4 transition-all ${isCustom ? 'text-purple-500' : 'text-primary'}`}>
          Comenzar Proyecto <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.button>
  );
};

interface HomeViewProps {
  onSelectService: (view: 'video' | 'thumbnail' | 'web' | 'custom') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSelectService }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-12"
    >
      <div className="space-y-4">
        <h2 className="text-6xl font-light tracking-tighter leading-tight text-on-surface">
          ¿Qué proyecto vamos a <br />
          <span className="font-black text-primary italic">crear hoy?</span>
        </h2>
        <p className="text-on-surface-variant text-xl max-w-xl font-medium">
          Selecciona una categoría de servicio para configurar tu próximo gran lanzamiento.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 h-full">
        <ServiceCard
          title="Edición de Video"
          description="Montaje, colorización y audio profesional para tus proyectos cinematográficos."
          icon={<Clapperboard className="w-7 h-7" />}
          onClick={() => onSelectService('video')}
          color="primary"
        />
        <ServiceCard
          title="Diseño de Miniaturas"
          description="Miniaturas de alto impacto diseñadas para maximizar tus clics y retención."
          icon={<Zap className="w-7 h-7" />}
          onClick={() => onSelectService('thumbnail')}
          color="secondary"
          badge="100% GRATIS"
        />
        <ServiceCard
          title="Interfaz Web"
          description="Landing pages de alto rendimiento con optimización SEO y tecnología AI."
          icon={<Globe className="w-7 h-7" />}
          onClick={() => onSelectService('web')}
          color="emerald-500"
        />
        <ServiceCard
          title="Proyecto Personalizado"
          description="¿Tu idea no encaja en las categorías? Cuéntamela aquí para un trato VIP."
          icon={<Wrench className="w-7 h-7" />}
          onClick={() => onSelectService('custom')}
          color="purple-500"
          isCustom
        />
      </div>

      <div className="bg-surface/30 border border-outline border-dashed rounded-bento-lg p-12 flex flex-col items-center justify-center text-center group cursor-not-allowed hover:bg-surface/50 transition-colors">
        <div className="w-16 h-16 rounded-full border-2 border-outline border-dashed flex items-center justify-center text-on-surface-variant/30 mb-4 group-hover:scale-110 transition-transform">
          <Plus className="w-8 h-8" />
        </div>
        <p className="text-on-surface-variant font-medium">Más servicios multimedia próximamente...</p>
      </div>
    </motion.div>
  );
};
