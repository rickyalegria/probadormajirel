import React, { useState } from 'react';
import { Uploader } from './components/Uploader';
import { ColorPalette } from './components/ColorPalette';
import { Button } from './components/Button';
import { ResultView } from './components/ResultView';
import { HAIR_COLORS } from './constants';
import { HairColor, ProcessingState } from './types';
import { generateHairColorPreview } from './services/geminiService';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<HairColor | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [state, setState] = useState<ProcessingState>({ status: 'idle' });

  const handleImageSelected = (base64: string) => {
    setImage(base64);
    setState({ status: 'idle' });
    // Reset selection if new image
    setResultImage(null);
  };

  const handleReset = () => {
    setImage(null);
    setResultImage(null);
    setSelectedColor(null);
    setState({ status: 'idle' });
  };

  const handleTryAnotherColor = () => {
    setResultImage(null);
    setState({ status: 'idle' });
  };

  const handleGenerate = async () => {
    if (!image || !selectedColor) return;

    setState({ status: 'generating' });
    try {
      const result = await generateHairColorPreview(image, selectedColor);
      setResultImage(result);
      setState({ status: 'success' });
    } catch (error) {
      console.error(error);
      setState({ status: 'error', message: 'Hubo un error al procesar tu imagen. Por favor intenta de nuevo.' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-salon-dark">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-salon-black rounded-full flex items-center justify-center text-white font-serif font-bold">
              AG
            </div>
            <h1 className="font-serif text-xl md:text-2xl font-bold tracking-tight text-salon-black">
              Aracelli Gomez <span className="text-gold-500 font-light text-base md:text-lg">| Salón</span>
            </h1>
          </div>
          <div className="text-xs font-bold tracking-widest text-gray-400 uppercase hidden sm:block">
            Simulador Majirel
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 max-w-5xl">
        
        {/* Error Message */}
        {state.status === 'error' && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{state.message}</p>
              </div>
            </div>
          </div>
        )}

        {!image ? (
          <div className="max-w-2xl mx-auto animate-fade-in-up">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-serif text-salon-black mb-4">Descubre tu nuevo look</h2>
              <p className="text-lg text-gray-600">
                Prueba virtualmente la gama de colores Majirel antes de tu cita. 
                Sube una foto y deja que la magia suceda.
              </p>
            </div>
            <Uploader onImageSelected={handleImageSelected} />
          </div>
        ) : resultImage ? (
           <ResultView 
             originalImage={image} 
             resultImage={resultImage} 
             onReset={handleTryAnotherColor} 
             colorName={selectedColor?.name || 'Nuevo Color'}
           />
        ) : (
          <div className="flex flex-col gap-8 animate-fade-in">
             <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={image} alt="Preview" className="w-16 h-16 rounded-full object-cover border-2 border-gold-400" />
                  <div>
                    <h3 className="font-serif font-bold">Tu foto</h3>
                    <button onClick={handleReset} className="text-xs text-red-500 hover:underline">Cambiar foto</button>
                  </div>
                </div>
                {selectedColor && (
                   <div className="hidden sm:block text-right">
                     <span className="block text-xs text-gray-400 uppercase">Seleccionado</span>
                     <span className="font-bold text-gold-600">{selectedColor.name}</span>
                   </div>
                )}
             </div>

             <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm">
                <h3 className="text-xl font-serif mb-6 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-salon-black text-white text-xs flex items-center justify-center">1</span>
                  Elige tu tono Majirel
                </h3>
                <ColorPalette selectedColor={selectedColor} onSelect={setSelectedColor} />
             </div>

             <div className="sticky bottom-4 z-40">
                <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-gray-100 max-w-md mx-auto">
                   {state.status === 'generating' ? (
                     <div className="flex flex-col items-center justify-center py-2">
                        <div className="w-8 h-8 border-4 border-gold-200 border-t-gold-600 rounded-full animate-spin mb-2"></div>
                        <p className="text-sm font-medium animate-pulse text-gold-600">Aplicando tinte virtualmente...</p>
                     </div>
                   ) : (
                      <Button 
                        onClick={handleGenerate} 
                        fullWidth 
                        disabled={!selectedColor}
                        className={!selectedColor ? 'opacity-50' : 'animate-bounce-subtle'}
                      >
                        {selectedColor ? `Ver ${selectedColor.name} en mí` : 'Selecciona un color arriba'}
                      </Button>
                   )}
                </div>
             </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-salon-dark text-white py-8 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl mb-2">Aracelli Gomez</h2>
          <p className="text-gray-400 text-sm mb-4">Expertos en coloración y cuidado capilar.</p>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-4"></div>
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Salón Aracelli Gomez. Todos los derechos reservados.
            <br/>
            Los colores mostrados son una simulación digital y pueden variar del resultado real.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
