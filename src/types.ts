/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Option {
  id: string;
  name: string;
  price: number;
  description: string;
  icon?: string;
}

export interface ConfigState {
  montaje: string; // Selección única
  materialAdicional: string[]; // Selección múltiple
  resolucion: string; // Selección única
  audio: string[]; // Selección múltiple
  graficos: string[]; // Selección múltiple (including watermark)
  watermark: boolean;
  aspectRatio: string;
  duracion: number; // Minutes (Real number)
  velocidad: string;
  promoCode: string;
  revisiones: number;
}

export interface ThumbnailConfigState {
  packageId: string;
  extraRevisiones: number;
  deliveryTime: '5-days' | '4-days' | '3-days' | '2-days' | '1-day';
  promoCode: string;
}

export interface WebConfigState {
  paginasExtras: number;
  diasAdelanto: number;
  revisionesExtras: number;
  upscalePhoto: boolean;
  upscaleVideo: boolean;
  genContentPhoto: boolean;
  genContentVideo: boolean;
  photoFill: boolean;
  mobileAdaptation: boolean;
  copywritingPro: boolean;
  promoCode: string;
}

export interface ThumbnailPackage {
  id: string;
  name: string;
  price: number;
  description: string;
  config: Partial<ThumbnailConfigState>;
}

export const THUMBNAIL_PACKAGES: ThumbnailPackage[] = [
  {
    id: 'starter',
    name: 'Paquete Starter',
    price: 0,
    description: 'Una miniatura terminada con diseño profesional, sin variantes ni revisiones extra. Entrega estándar de 5 días.',
    config: {
      packageId: 'starter',
      extraRevisiones: 0,
      deliveryTime: '5-days'
    }
  },
  {
    id: 'creator',
    name: 'Paquete Creator',
    price: 8,
    description: 'La misma miniatura con dos variantes para elegir y dos revisiones incluidas. Entrega estándar de 4 días.',
    config: {
      packageId: 'creator',
      extraRevisiones: 0,
      deliveryTime: '4-days'
    }
  },
  {
    id: 'viral',
    name: 'Paquete Viral',
    price: 12,
    description: 'Todo lo del paquete Creator más el archivo fuente editable. Entrega estándar de 3 días.',
    config: {
      packageId: 'viral',
      extraRevisiones: 0,
      deliveryTime: '3-days'
    }
  }
];

export const MONTAJE_OPTIONS: Option[] = [
  { id: 'corte-simple', name: 'Corte Simple', price: 7, description: 'Limpieza de errores y silencios.' },
  { id: 'ritmo-dinamico', name: 'Ritmo Dinámico', price: 10, description: 'Cortes rápidos para redes sociales.' },
  { id: 'montaje-narrativo', name: 'Montaje Narrativo', price: 14, description: 'Organización de clips para contar historias.' },
];

export const MATERIAL_OPTIONS: Option[] = [
  { id: 'imagenes', name: 'Imágenes', price: 3, description: 'Fotos de apoyo que ilustran y dan variedad visual.' },
  { id: 'videos-extra', name: 'Videos Extra', price: 7, description: 'Clips adicionales para enriquecer el contenido.' },
  { id: 'stock-footage', name: 'Stock Footage', price: 10, description: 'Búsqueda de videos profesionales de archivo.' },
];

export const RESOLUCION_OPTIONS: Option[] = [
  { id: '720p', name: '720p', price: 0, description: 'Resolución estándar equilibrada.' },
  { id: '1080p', name: '1080p', price: 7, description: 'Alta definición nítida.' },
  { id: '4k', name: '4K Cinema', price: 10, description: 'Máxima calidad y detalle.' },
];

export const AUDIO_OPTIONS: Option[] = [
  { id: 'limpieza', name: 'Limpieza de Audio', price: 5, description: 'Eliminación de ruidos externos para una voz clara.' },
  { id: 'musica', name: 'Música', price: 3, description: 'Pista de fondo adecuada y libre de copyright.' },
  { id: 'sfx', name: 'SFX', price: 3, description: 'Efectos sonoros que resaltan acciones.' },
];

export const GRAFICOS_OPTIONS: Option[] = [
  { id: 'animacion-basica', name: 'Animación Básica', price: 2, description: 'Títulos elegantes.' },
  { id: 'motion-graphics', name: 'Motion Graphics', price: 7, description: 'Gráficos animados modernos.' },
  { id: 'watermark', name: 'Marca de Agua', price: 7, description: 'Protección de autor.' },
];

export const ASPECT_RATIO_OPTIONS: Option[] = [
  { id: '16:9', name: 'YouTube (16:9)', price: 0, description: 'Horizontal' },
  { id: '9:16', name: 'Reels/TikTok (9:16)', price: 0, description: 'Vertical' },
];

export interface Package {
  id: string;
  name: string;
  price: number;
  description: string;
  config: Partial<ConfigState>;
}

export const PACKAGES: Package[] = [
  {
    id: 'academico',
    name: 'Pack Académico',
    price: 29,
    description: 'Básico pro. Ideal para presentaciones.',
    config: {
      montaje: 'corte-simple',
      materialAdicional: ['imagenes'],
      resolucion: '1080p',
      audio: ['limpieza'],
      graficos: ['animacion-basica'],
      watermark: false,
      duracion: 1
    }
  },
  {
    id: 'youtuber',
    name: 'Pack YouTuber / Reel',
    price: 42,
    description: 'Optimizado para retención y dinamismo social.',
    config: {
      montaje: 'ritmo-dinamico',
      materialAdicional: ['videos-extra'],
      resolucion: '1080p',
      audio: ['musica', 'sfx'],
      graficos: ['motion-graphics'],
      watermark: false,
      duracion: 1
    }
  },
  {
    id: 'pro',
    name: 'Pack Pro Cinema',
    price: 47,
    description: 'La máxima calidad para marcas que buscan impacto.',
    config: {
      montaje: 'montaje-narrativo',
      materialAdicional: [],
      resolucion: '4k',
      audio: ['limpieza', 'musica', 'sfx'],
      graficos: ['watermark'],
      watermark: true,
      duracion: 1
    }
  },
  {
    id: 'emprendedor',
    name: 'Pack Emprendedor',
    price: 34,
    description: 'Equilibrio perfecto para negocios en crecimiento.',
    config: {
      montaje: 'ritmo-dinamico',
      materialAdicional: [],
      resolucion: '1080p',
      audio: ['musica'],
      graficos: ['motion-graphics', 'animacion-basica'],
      watermark: true,
      duracion: 1
    }
  }
];
