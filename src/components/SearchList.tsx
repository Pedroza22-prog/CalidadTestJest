import { useState } from "react";

const NOMBRES = [
  "Ana García",
  "Carlos López",
  "María Rodríguez",
  "José Martínez",
  "Laura Sánchez",
  "Antonio Pérez",
  "Carmen Fernández",
  "Francisco González",
  "Isabel Moreno",
  "Miguel Ruiz",
  "Elena Jiménez",
  "Rafael Torres",
  "Pilar Díaz",
  "Andrés Herrera",
  "Cristina Vega",
  "David Morales",
  "Beatriz Romero",
  "Sergio Campos",
  "Natalia Ortega",
  "Javier Delgado"
];

export default function SearchList() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNames = NOMBRES.filter(name =>
    name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-bold">Buscador en Lista</h1>
      
      <div className="w-full max-w-md">
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Buscar nombres..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
        />
      </div>

      <div className="w-full max-w-md">
        {searchTerm === "" ? (
          <div className="text-center text-gray-500">
            <p className="text-lg">Ingresa un término de búsqueda para filtrar la lista</p>
            <p className="text-sm mt-2">Total de nombres: {NOMBRES.length}</p>
          </div>
        ) : filteredNames.length > 0 ? (
          <div className="bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <p className="text-sm text-gray-600">
                Mostrando {filteredNames.length} de {NOMBRES.length} nombres
              </p>
            </div>
            <ul className="divide-y divide-gray-200">
              {filteredNames.map((name, index) => (
                <li key={index} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                  <span className="text-gray-800">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="text-center text-gray-500 bg-gray-50 border border-gray-200 rounded-lg p-8">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-lg font-semibold">No encontrado</p>
            <p className="text-sm mt-2">
              No se encontraron nombres que coincidan con "{searchTerm}"
            </p>
          </div>
        )}
      </div>

      {searchTerm !== "" && (
        <button
          onClick={() => setSearchTerm("")}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600 transition-colors"
        >
          Limpiar búsqueda
        </button>
      )}
    </div>
  );
}
