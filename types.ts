export interface HairColor {
  code: string;
  name: string;
  hex: string; // Approximate hex for UI display
  category: ColorCategory;
}

export enum ColorCategory {
  FUNDAMENTALES = 'Fundamentales',
  DORADOS = 'Dorados',
  CENIZAS = 'Cenizas',
  MOKAS = 'Mokas',
  COBRES = 'Cobres',
  ROJOS = 'Rojos / Caoba',
  VIOLIN = 'Violín / Irisados',
  MARRONES = 'Marrones / Beige',
}

export interface ProcessingState {
  status: 'idle' | 'uploading' | 'generating' | 'success' | 'error';
  message?: string;
}
