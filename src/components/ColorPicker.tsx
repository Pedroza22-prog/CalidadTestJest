import { useState, useEffect } from "react";

export default function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState("#ffffff");

  useEffect(() => {
    // Cargar color guardado del localStorage al montar el componente
    const savedColor = localStorage.getItem("color-picker-color");
    if (savedColor) {
      setSelectedColor(savedColor);
    }
  }, []);

  useEffect(() => {
    // Guardar color en localStorage cuando cambie
    localStorage.setItem("color-picker-color", selectedColor);
  }, [selectedColor]);

  const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedColor(event.target.value);
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-bold">Selector de Colores</h1>
      
      <div className="flex flex-col items-center gap-4">
        <label htmlFor="color-picker" className="text-lg font-semibold">
          Selecciona un color:
        </label>
        <input
          id="color-picker"
          type="color"
          value={selectedColor}
          onChange={handleColorChange}
          className="w-20 h-20 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-gray-400"
        />
        <div className="text-sm text-gray-600">
          Color seleccionado: <span className="font-mono font-bold">{selectedColor}</span>
        </div>
      </div>

      <div 
        className="w-80 h-80 border-4 border-gray-300 rounded-lg shadow-lg transition-colors duration-300"
        style={{ backgroundColor: selectedColor }}
      >
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-white font-bold text-xl drop-shadow-lg">
            ¡Hola Mundo!
          </span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setSelectedColor("#ffffff")}
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg shadow hover:bg-gray-300 transition-colors"
        >
          Blanco
        </button>
        <button
          onClick={() => setSelectedColor("#000000")}
          className="px-4 py-2 bg-black text-white rounded-lg shadow hover:bg-gray-800 transition-colors"
        >
          Negro
        </button>
        <button
          onClick={() => setSelectedColor("#ff0000")}
          className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition-colors"
        >
          Rojo
        </button>
        <button
          onClick={() => setSelectedColor("#00ff00")}
          className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition-colors"
        >
          Verde
        </button>
        <button
          onClick={() => setSelectedColor("#0000ff")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-colors"
        >
          Azul
        </button>
      </div>
    </div>
  );
}
