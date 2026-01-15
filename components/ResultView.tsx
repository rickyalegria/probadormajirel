import React from 'react';
import { Button } from './Button';

interface ResultViewProps {
  originalImage: string;
  resultImage: string;
  onReset: () => void;
  colorName: string;
}

export const ResultView: React.FC<ResultViewProps> = ({ originalImage, resultImage, onReset, colorName }) => {
  return (
    <div className="flex flex-col items-center animate-fade-in">
      <div className="w-full bg-white p-6 rounded-xl shadow-sm mb-8">
        <h3 className="text-2xl font-serif text-center mb-6">Resultado: <span className="text-gold-600">{colorName}</span></h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col items-center">
            <span className="mb-2 text-xs font-bold tracking-widest text-gray-400 uppercase">Antes</span>
            <div className="relative rounded-lg overflow-hidden shadow-lg w-full aspect-[3/4]">
              <img src={originalImage} alt="Original" className="object-cover w-full h-full" />
            </div>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="mb-2 text-xs font-bold tracking-widest text-gray-400 uppercase">Después</span>
            <div className="relative rounded-lg overflow-hidden shadow-lg w-full aspect-[3/4] ring-4 ring-gold-400 ring-offset-4">
              <img src={resultImage} alt="Resultado" className="object-cover w-full h-full" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                 <p className="text-white font-serif italic text-lg">{colorName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <a 
          href={resultImage} 
          download={`aracelli-gomez-cambio-look-${Date.now()}.jpg`}
          className="w-full"
        >
            <Button fullWidth variant="secondary">
                Descargar Imagen
            </Button>
        </a>
        <Button onClick={onReset} fullWidth variant="outline">
          Probar Otro Color
        </Button>
      </div>
    </div>
  );
};
