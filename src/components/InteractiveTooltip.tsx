import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info } from 'lucide-react';

interface InteractiveTooltipProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  animationClass?: string;
}

export const InteractiveTooltip: React.FC<InteractiveTooltipProps> = ({ 
  icon, 
  title, 
  description,
  animationClass = "" 
}) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="relative flex items-center group cursor-help ml-1"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <div className={`p-1 rounded-full bg-on-surface-variant/10 hover:bg-secondary/20 transition-colors ${animationClass}`}>
        <Info className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
      </div>

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 z-[100] w-56 p-4 bg-surface/60 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl pointer-events-none overflow-hidden"
          >
            {/* Ambient Glow in Tooltip */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-secondary/10 rounded-full blur-xl" />
            
            <div className="relative flex flex-col items-center text-center gap-2">
              <div className={`text-secondary ${animationClass}`}>
                {icon}
              </div>
              <h4 className="text-[11px] font-black uppercase tracking-tight text-on-surface leading-tight">
                {title}
              </h4>
              <p className="text-[10px] text-on-surface-variant leading-relaxed">
                {description}
              </p>
            </div>
            
            {/* Tooltip Tip */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-white/10" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
