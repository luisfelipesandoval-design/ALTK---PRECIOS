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
  iaCalidad: string[];
  composicionArte: string[];
  entregaLogistica: string[];
  revisiones: number;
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

export const IA_CALIDAD_THUMBNAIL: Option[] = [
  { id: 'upscaling', name: 'IA Upscaling 4K', price: 2, description: 'Transformamos tu captura borrosa en una imagen cristalina mediante IA.' },
  { id: 'recorte', name: 'Recorte de Sujeto', price: 2, description: 'Extracción precisa del protagonista con bordes o sombras.' },
  { id: 'retoque', name: 'Retoque de Rostro', price: 2, description: 'Iluminación, enfoque en ojos y suavizado de piel profesional.' },
  { id: 'iluminacion', name: 'Iluminación Pro', price: 2, description: 'Balance dinámico de sombras y luces para mayor realismo.' },
];

export const COMPOSICION_THUMBNAIL: Option[] = [
  { id: 'premium', name: 'Composición Premium', price: 5, description: 'Capas avanzadas, tipografías de autor y jerarquía visual de alto impacto.' },
  { id: 'fondo', name: 'Fondo Personalizado', price: 4, description: 'Creación de escenario digital o uso de Generative Fill.' },
  { id: 'enfasis', name: 'Elementos de Énfasis', price: 3, description: 'Flechas, círculos, emojis 3D o iconos que dirigen la mirada.' },
];

export const LOGISTICA_THUMBNAIL: Option[] = [
  { id: 'variante', name: 'Variante A/B', price: 8, description: 'Entrega de dos versiones para testear cuál genera más clics.' },
  { id: 'editable', name: 'Archivo Editable', price: 10, description: 'Enlace de Canva o fuente original para cambios futuros.' },
];

export interface ThumbnailPackage {
  id: string;
  name: string;
  price: number;
  description: string;
  config: Partial<ThumbnailConfigState>;
}

export const THUMBNAIL_PACKAGES: ThumbnailPackage[] = [
  {
    id: 'gaming',
    name: 'Pack Gaming',
    price: 15,
    description: 'Miniatura explosiva estilo pro-gaming.',
    config: {
      iaCalidad: ['recorte'],
      composicionArte: ['premium', 'enfasis'],
      revisiones: 1
    }
  },
  {
    id: 'educativo',
    name: 'Pack Educativo',
    price: 13,
    description: 'Limpio y profesional para tutoriales o cursos.',
    config: {
      composicionArte: ['premium', 'enfasis'],
      revisiones: 1
    }
  },
  {
    id: 'tops',
    name: 'Pack Tops',
    price: 14,
    description: 'Diseño optimizado para listas y curiosidades.',
    config: {
      iaCalidad: ['upscaling'],
      composicionArte: ['fondo', 'enfasis'],
      revisiones: 1
    }
  },
  {
    id: 'vlog',
    name: 'Pack Vlog',
    price: 9,
    description: 'Resalta tu personalidad en cada aventura.',
    config: {
      iaCalidad: ['retoque', 'upscaling'],
      revisiones: 1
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
