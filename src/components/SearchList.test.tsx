import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SearchList from "./SearchList";

describe("SearchList Component", () => {
  test("lista inicial muestra todos los elementos", () => {
    render(<SearchList />);
    
    // Verifica que muestra el mensaje inicial
    expect(screen.getByText("Ingresa un término de búsqueda para filtrar la lista")).toBeInTheDocument();
    expect(screen.getByText("Total de nombres: 20")).toBeInTheDocument();
    
    // Verifica que el input está presente
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    expect(searchInput).toBeInTheDocument();
  });

  test("al escribir, se filtran los nombres que coincidan", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    
    // Busca nombres que contengan "ana"
    fireEvent.change(searchInput, { target: { value: "ana" } });
    
    // Verifica que se muestra el contador
    expect(screen.getByText("Mostrando 1 de 20 nombres")).toBeInTheDocument();
    
    // Verifica que se muestra "Ana García"
    expect(screen.getByText("Ana García")).toBeInTheDocument();
    
    // Verifica que no se muestran otros nombres
    expect(screen.queryByText("Carlos López")).not.toBeInTheDocument();
  });

  test("búsqueda es case insensitive", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    
    // Busca con mayúsculas
    fireEvent.change(searchInput, { target: { value: "CARLOS" } });
    
    expect(screen.getByText("Carlos López")).toBeInTheDocument();
    expect(screen.getByText("Mostrando 1 de 20 nombres")).toBeInTheDocument();
    
    // Busca con minúsculas
    fireEvent.change(searchInput, { target: { value: "ana" } });
    
    expect(screen.getByText("Ana García")).toBeInTheDocument();
    expect(screen.getByText("Mostrando 1 de 20 nombres")).toBeInTheDocument();
  });

  test("búsqueda por apellido funciona", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    
    // Busca por apellido
    fireEvent.change(searchInput, { target: { value: "García" } });
    
    expect(screen.getByText("Ana García")).toBeInTheDocument();
    expect(screen.getByText("Mostrando 1 de 20 nombres")).toBeInTheDocument();
  });

  test("búsqueda parcial funciona", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    
    // Busca parte del nombre
    fireEvent.change(searchInput, { target: { value: "Jos" } });
    
    expect(screen.getByText("José Martínez")).toBeInTheDocument();
    expect(screen.getByText("Mostrando 1 de 20 nombres")).toBeInTheDocument();
  });

  test("si no hay coincidencias, se muestra un mensaje 'No encontrado'", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    
    // Busca algo que no existe
    fireEvent.change(searchInput, { target: { value: "xyz" } });
    
    // Verifica que se muestra el mensaje de no encontrado
    expect(screen.getByText("No encontrado")).toBeInTheDocument();
    expect(screen.getByText('No se encontraron nombres que coincidan con "xyz"')).toBeInTheDocument();
    
    // Verifica que no se muestran nombres
    expect(screen.queryByText("Ana García")).not.toBeInTheDocument();
  });

  test("búsqueda múltiple funciona", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    
    // Busca nombres que contengan "a" (debería mostrar varios)
    fireEvent.change(searchInput, { target: { value: "a" } });
    
    // Verifica que se muestran múltiples nombres
    expect(screen.getByText("Ana García")).toBeInTheDocument();
    expect(screen.getByText("Carlos López")).toBeInTheDocument();
    expect(screen.getByText("María Rodríguez")).toBeInTheDocument();
    
    // Verifica el contador
    const counterText = screen.getByText(/Mostrando \d+ de 20 nombres/);
    expect(counterText).toBeInTheDocument();
  });

  test("botón limpiar búsqueda funciona", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    
    // Realiza una búsqueda
    fireEvent.change(searchInput, { target: { value: "ana" } });
    
    // Verifica que se muestra el botón limpiar
    const clearButton = screen.getByRole("button", { name: /Limpiar búsqueda/i });
    expect(clearButton).toBeInTheDocument();
    
    // Hace clic en limpiar
    fireEvent.click(clearButton);
    
    // Verifica que se limpió la búsqueda
    expect(searchInput).toHaveValue("");
    expect(screen.getByText("Ingresa un término de búsqueda para filtrar la lista")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Limpiar búsqueda/i })).not.toBeInTheDocument();
  });

  test("input vacío no muestra botón limpiar", () => {
    render(<SearchList />);
    
    // Verifica que inicialmente no hay botón limpiar
    expect(screen.queryByRole("button", { name: /Limpiar búsqueda/i })).not.toBeInTheDocument();
  });

  test("input mantiene el valor durante la búsqueda", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    const searchTerm = "test";
    
    fireEvent.change(searchInput, { target: { value: searchTerm } });
    
    expect(searchInput).toHaveValue(searchTerm);
    
    // Verifica que el valor se mantiene
    expect(searchInput).toHaveValue(searchTerm);
  });

  test("mensaje de contador es correcto", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    
    // Búsqueda que debería devolver múltiples resultados
    fireEvent.change(searchInput, { target: { value: "a" } });
    
    // Verifica que se muestra algún contador (no importa el número exacto)
    expect(screen.getByText(/Mostrando \d+ de 20 nombres/)).toBeInTheDocument();
  });

  test("placeholder del input es correcto", () => {
    render(<SearchList />);
    
    const searchInput = screen.getByPlaceholderText("Buscar nombres...");
    expect(searchInput).toHaveAttribute("placeholder", "Buscar nombres...");
  });
});
