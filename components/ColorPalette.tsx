import React, { useState } from 'react';
import { HAIR_COLORS } from '../constants';
import { HairColor, ColorCategory } from '../types';

interface ColorPaletteProps {
  selectedColor: HairColor | null;
  onSelect: (color: HairColor) => void;
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({ selectedColor, onSelect }) => {
  const categories = Object.values(ColorCategory);
  const [activeCategory, setActiveCategory] = useState<ColorCategory>(ColorCategory.FUNDAMENTALES);

  const filteredColors = HAIR_COLORS.filter(c => c.category === activeCategory);

  return (
    <div className="w-full">
      <div className="flex overflow-x-auto gap-2 mb-6 pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-all ${
              activeCategory === cat 
                ? 'bg-salon-black text-white' 
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gold-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredColors.map((color) => (
          <button
            key={color.code}
            onClick={() => onSelect(color)}
            className={`relative group flex flex-col items-center p-3 rounded-lg bg-white border-2 transition-all ${
              selectedColor?.code === color.code 
                ? 'border-gold-500 shadow-lg ring-2 ring-gold-200' 
                : 'border-transparent hover:border-gray-200 hover:shadow-md'
            }`}
          >
            <div 
              className="w-16 h-16 rounded-full shadow-inner mb-3 border border-gray-100"
              style={{ backgroundColor: color.hex }}
            >
              {/* Gloss effect overlay */}
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-black/20 to-white/30"></div>
            </div>
            <span className="text-xs font-bold text-gray-400 mb-1">{color.code}</span>
            <span className="text-sm font-medium text-center text-salon-dark leading-tight line-clamp-2">
              {color.name}
            </span>
            
            {selectedColor?.code === color.code && (
              <div className="absolute top-2 right-2 text-gold-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
