/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, 
  Bell, 
  Sun, 
  Moon,
  Home,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { HomeView } from './components/HomeView';
import { VideoView } from './components/VideoView';
import { ThumbnailView } from './components/ThumbnailView';
import { WebView } from './components/WebView';
import { CustomProjectView } from './components/CustomProjectView';
import { ConfigState, ThumbnailConfigState, WebConfigState } from './types';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [view, setView] = useState<'home' | 'video' | 'thumbnail' | 'web' | 'custom'>('home');
  const [promoCode, setPromoCode] = useState('');
  
  // Persistent Config States
  const [videoConfig, setVideoConfig] = useState<ConfigState>({
    montaje: 'ritmo-dinamico',
    materialAdicional: [],
    resolucion: '1080p',
    audio: ['limpieza'],
    graficos: [],
    watermark: false,
    aspectRatio: '16:9',
    duracion: 2, 
    velocidad: 'estandar',
    promoCode: '',
    revisiones: 1,
  });

  const [thumbnailConfig, setThumbnailConfig] = useState<ThumbnailConfigState>({
    iaCalidad: [],
    composicionArte: [],
    entregaLogistica: [],
    revisiones: 1,
    promoCode: '',
  });

  const [webConfig, setWebConfig] = useState<WebConfigState>({
    paginasExtras: 0,
    diasAdelanto: 0,
    revisionesExtras: 0,
    upscalePhoto: false,
    upscaleVideo: false,
    genContentPhoto: false,
    genContentVideo: false,
    photoFill: false,
    mobileAdaptation: false,
    copywritingPro: false,
    promoCode: '',
  });

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleBackToHome = () => {
    setView('home');
  };

  return (
    <div className="bg-background text-on-surface font-sans overflow-x-hidden min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-8 h-20 bg-background/80 backdrop-blur-xl border-b border-outline">
        <div className="flex items-center gap-6">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={handleBackToHome}
          >
            <div className="w-10 h-10 bg-primary-dark rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
              A
            </div>
            <h1 className="text-xl font-bold tracking-tight text-on-surface uppercase antialiased">ALTK</h1>
          </div>
          
          <AnimatePresence>
            {view !== 'home' && (
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onClick={handleBackToHome}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-outline text-xs font-bold text-on-surface-variant hover:text-primary hover:border-primary transition-all uppercase tracking-widest"
              >
                <ArrowLeft className="w-4 h-4" />
                Inicio
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-10 h-10 rounded-xl border border-outline bg-surface flex items-center justify-center hover:bg-primary/10 transition-colors text-on-surface"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-28 pb-40 px-6 max-w-5xl mx-auto text-on-surface min-h-[calc(100vh-80px)]">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <HomeView key="home" onSelectService={(v) => setView(v)} />
          )}
          {view === 'video' && (
            <VideoView 
              key="video" 
              promoCode={promoCode} 
              onPromoChange={setPromoCode}
              config={videoConfig}
              onConfigChange={setVideoConfig}
            />
          )}
          {view === 'thumbnail' && (
            <ThumbnailView 
              key="thumbnail" 
              promoCode={promoCode} 
              onPromoChange={setPromoCode}
              config={thumbnailConfig}
              onConfigChange={setThumbnailConfig}
            />
          )}
          {view === 'web' && (
            <WebView 
              key="web" 
              promoCode={promoCode} 
              onPromoChange={setPromoCode}
              config={webConfig}
              onConfigChange={setWebConfig}
            />
          )}
          {view === 'custom' && (
            <CustomProjectView 
              key="custom" 
              onBack={() => setView('home')} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Global Contact / Persistent Logic can go here if needed, 
          but usually specific to views. 
          Promo code is already shared. */}
    </div>
  );
}

