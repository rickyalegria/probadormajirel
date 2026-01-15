import React, { useRef } from 'react';
import { Button } from './Button';

interface UploaderProps {
  onImageSelected: (base64: string) => void;
}

export const Uploader: React.FC<UploaderProps> = ({ onImageSelected }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelected(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[400px] border-2 border-dashed border-gray-300 rounded-xl bg-white p-8 hover:border-gold-500 transition-colors">
      <div className="mb-6 bg-gray-50 p-6 rounded-full">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <h3 className="text-2xl font-serif text-salon-dark mb-2 text-center">Sube tu foto</h3>
      <p className="text-gray-500 mb-8 text-center max-w-md">
        Para obtener mejores resultados, utiliza una foto con buena iluminación donde tu cabello se vea claramente, preferiblemente de frente.
      </p>
      
      <input 
        type="file" 
        accept="image/*" 
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden" 
      />
      
      <Button onClick={() => inputRef.current?.click()}>
        Seleccionar Foto
      </Button>
    </div>
  );
};
