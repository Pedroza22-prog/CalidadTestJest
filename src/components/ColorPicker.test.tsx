import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ColorPicker from "./ColorPicker";

describe("ColorPicker Component", () => {
  beforeEach(() => {
    // Mock localStorage
    let store: Record<string, string> = {};
    const localStorageMock = {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => { store[key] = value.toString(); },
      clear: () => { store = {}; },
      removeItem: (key: string) => { delete store[key]; },
    };
    Object.defineProperty(window, "localStorage", { value: localStorageMock });
  });

  test("el color inicial es blanco", () => {
    render(<ColorPicker />);
    
    const colorInput = screen.getByDisplayValue("#ffffff");
    expect(colorInput).toHaveValue("#ffffff");
    
    const colorDisplay = screen.getByText("#ffffff");
    expect(colorDisplay).toBeInTheDocument();
  });

  test("al seleccionar un nuevo color, el div se actualiza", () => {
    render(<ColorPicker />);
    
    const colorInput = screen.getByDisplayValue("#ffffff");
    const colorDiv = screen.getByText("¡Hola Mundo!").parentElement?.parentElement;
    
    // Cambia el color a rojo
    fireEvent.change(colorInput, { target: { value: "#ff0000" } });
    
    expect(colorInput).toHaveValue("#ff0000");
    expect(colorDiv).toHaveStyle({ backgroundColor: "#ff0000" });
    
    // Verifica que el texto del color se actualizó
    expect(screen.getByText("#ff0000")).toBeInTheDocument();
  });

  test("persistencia en localStorage", () => {
    // Configura un color guardado previamente
    localStorage.setItem("color-picker-color", "#00ff00");
    
    render(<ColorPicker />);
    
    // Verifica que carga el color guardado
    const colorInput = screen.getByDisplayValue("#00ff00");
    expect(colorInput).toHaveValue("#00ff00");
    
    const colorDiv = screen.getByText("¡Hola Mundo!").parentElement?.parentElement;
    expect(colorDiv).toHaveStyle({ backgroundColor: "#00ff00" });
  });

  test("guarda el color en localStorage cuando cambia", () => {
    render(<ColorPicker />);
    
    const colorInput = screen.getByDisplayValue("#ffffff");
    
    // Cambia el color
    fireEvent.change(colorInput, { target: { value: "#0000ff" } });
    
    // Verifica que se guardó en localStorage
    expect(localStorage.getItem("color-picker-color")).toBe("#0000ff");
  });

  test("botones de colores predefinidos funcionan", () => {
    render(<ColorPicker />);
    
    const colorInput = screen.getByDisplayValue("#ffffff");
    const colorDiv = screen.getByText("¡Hola Mundo!").parentElement?.parentElement;
    
    // Prueba el botón rojo
    const redButton = screen.getByRole("button", { name: /Rojo/i });
    fireEvent.click(redButton);
    
    expect(colorInput).toHaveValue("#ff0000");
    expect(colorDiv).toHaveStyle({ backgroundColor: "#ff0000" });
    
    // Prueba el botón azul
    const blueButton = screen.getByRole("button", { name: /Azul/i });
    fireEvent.click(blueButton);
    
    expect(colorInput).toHaveValue("#0000ff");
    expect(colorDiv).toHaveStyle({ backgroundColor: "#0000ff" });
    
    // Prueba el botón verde
    const greenButton = screen.getByRole("button", { name: /Verde/i });
    fireEvent.click(greenButton);
    
    expect(colorInput).toHaveValue("#00ff00");
    expect(colorDiv).toHaveStyle({ backgroundColor: "#00ff00" });
  });

  test("botón blanco restaura el color inicial", () => {
    render(<ColorPicker />);
    
    const colorInput = screen.getByDisplayValue("#ffffff");
    const colorDiv = screen.getByText("¡Hola Mundo!").parentElement?.parentElement;
    
    // Cambia a un color diferente primero
    fireEvent.change(colorInput, { target: { value: "#ff0000" } });
    expect(colorDiv).toHaveStyle({ backgroundColor: "#ff0000" });
    
    // Hace clic en el botón blanco
    const whiteButton = screen.getByRole("button", { name: /Blanco/i });
    fireEvent.click(whiteButton);
    
    expect(colorInput).toHaveValue("#ffffff");
    expect(colorDiv).toHaveStyle({ backgroundColor: "#ffffff" });
  });

  test("botón negro funciona correctamente", () => {
    render(<ColorPicker />);
    
    const colorInput = screen.getByDisplayValue("#ffffff");
    const colorDiv = screen.getByText("¡Hola Mundo!").parentElement?.parentElement;
    
    const blackButton = screen.getByRole("button", { name: /Negro/i });
    fireEvent.click(blackButton);
    
    expect(colorInput).toHaveValue("#000000");
    expect(colorDiv).toHaveStyle({ backgroundColor: "#000000" });
  });

  test("muestra el código de color correctamente", () => {
    render(<ColorPicker />);
    
    const colorInput = screen.getByDisplayValue("#ffffff");
    
    // Verifica color inicial
    expect(screen.getByText("Color seleccionado: #ffffff")).toBeInTheDocument();
    
    // Cambia el color
    fireEvent.change(colorInput, { target: { value: "#123456" } });
    
    expect(screen.getByText("Color seleccionado: #123456")).toBeInTheDocument();
  });

  test("input tiene el atributo type color", () => {
    render(<ColorPicker />);
    
    const colorInput = screen.getByDisplayValue("#ffffff");
    expect(colorInput).toHaveAttribute("type", "color");
  });

  test("elemento div tiene las clases CSS correctas", () => {
    render(<ColorPicker />);
    
    const colorDiv = screen.getByText("¡Hola Mundo!").parentElement?.parentElement;
    expect(colorDiv).toHaveClass("w-80", "h-80", "border-4", "border-gray-300", "rounded-lg", "shadow-lg", "transition-colors", "duration-300");
  });
});
