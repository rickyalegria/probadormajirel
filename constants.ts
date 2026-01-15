import { HairColor, ColorCategory } from './types';

// Data extracted based on the provided L'Oréal Majirel charts
export const HAIR_COLORS: HairColor[] = [
  // Fundamentales
  { code: '3', name: 'Castaño Oscuro', hex: '#3B2F2F', category: ColorCategory.FUNDAMENTALES },
  { code: '4', name: 'Castaño', hex: '#4E3828', category: ColorCategory.FUNDAMENTALES },
  { code: '5', name: 'Castaño Claro', hex: '#634A36', category: ColorCategory.FUNDAMENTALES },
  { code: '6', name: 'Rubio Oscuro', hex: '#785F45', category: ColorCategory.FUNDAMENTALES },
  { code: '7', name: 'Rubio', hex: '#947656', category: ColorCategory.FUNDAMENTALES },
  { code: '8', name: 'Rubio Claro', hex: '#B8986B', category: ColorCategory.FUNDAMENTALES },
  { code: '9', name: 'Rubio Muy Claro', hex: '#DBC08C', category: ColorCategory.FUNDAMENTALES },

  // Dorados
  { code: '5.3', name: 'Castaño Claro Dorado', hex: '#7A5C38', category: ColorCategory.DORADOS },
  { code: '6.3', name: 'Rubio Oscuro Dorado', hex: '#917243', category: ColorCategory.DORADOS },
  { code: '7.3', name: 'Rubio Dorado', hex: '#B39255', category: ColorCategory.DORADOS },
  { code: '8.3', name: 'Rubio Claro Dorado', hex: '#D4B36A', category: ColorCategory.DORADOS },

  // Cenizas (Ash) - Cooler tones
  { code: '6.1', name: 'Rubio Oscuro Ceniza', hex: '#6E6259', category: ColorCategory.CENIZAS },
  { code: '7.1', name: 'Rubio Ceniza', hex: '#8A7F73', category: ColorCategory.CENIZAS },
  { code: '8.1', name: 'Rubio Claro Ceniza', hex: '#A89E92', category: ColorCategory.CENIZAS },
  { code: '9.1', name: 'Rubio Muy Claro Ceniza', hex: '#C7BFB4', category: ColorCategory.CENIZAS },
  { code: '7.11', name: 'Rubio Ceniza Profundo', hex: '#7D766D', category: ColorCategory.CENIZAS },

  // Mokas
  { code: '5.18', name: 'Castaño Claro Ceniza Moka', hex: '#614E46', category: ColorCategory.MOKAS },
  { code: '6.8', name: 'Rubio Oscuro Moka', hex: '#7D6356', category: ColorCategory.MOKAS },
  { code: '7.8', name: 'Rubio Moka', hex: '#967869', category: ColorCategory.MOKAS },
  { code: '8.8', name: 'Rubio Claro Moka', hex: '#B89987', category: ColorCategory.MOKAS },

  // Cobres (Copper)
  { code: '4.4', name: 'Castaño Cobrizo', hex: '#7A3828', category: ColorCategory.COBRES },
  { code: '7.4', name: 'Rubio Cobrizo', hex: '#C26A40', category: ColorCategory.COBRES },
  { code: '7.40', name: 'Rubio Cobrizo Intenso', hex: '#D66535', category: ColorCategory.COBRES },
  { code: '6.46', name: 'Rubio Oscuro Cobrizo Rojizo', hex: '#A84532', category: ColorCategory.COBRES },

  // Rojos / Caoba
  { code: '4.56', name: 'Castaño Caoba Rojizo', hex: '#662E2E', category: ColorCategory.ROJOS },
  { code: '5.6', name: 'Castaño Claro Rojizo', hex: '#8F3030', category: ColorCategory.ROJOS },
  { code: '6.66', name: 'Rubio Oscuro Rojizo Profundo', hex: '#B32424', category: ColorCategory.ROJOS },
  { code: '6.60', name: 'Rubio Oscuro Rojizo Intenso', hex: '#CC2929', category: ColorCategory.ROJOS },

  // Violín / Irisados
  { code: '4.20', name: 'Castaño Irisado Intenso', hex: '#4A2E40', category: ColorCategory.VIOLIN },
  { code: '5.20', name: 'Castaño Claro Irisado', hex: '#663F58', category: ColorCategory.VIOLIN },
  { code: '9.22', name: 'Rubio Muy Claro Irisado Profundo', hex: '#C9B1C2', category: ColorCategory.VIOLIN },

  // Marrones / Beige
  { code: '5.32', name: 'Castaño Claro Dorado Irisado', hex: '#6E5244', category: ColorCategory.MARRONES },
  { code: '7.31', name: 'Rubio Dorado Ceniza', hex: '#9E886D', category: ColorCategory.MARRONES },
  { code: '6.35', name: 'Rubio Oscuro Dorado Caoba', hex: '#80604D', category: ColorCategory.MARRONES },
];
