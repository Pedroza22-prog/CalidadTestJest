import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import CountdownTimer from "./CountdownTimer";

describe("CountdownTimer Component", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("se muestra el tiempo inicial correctamente", () => {
    render(<CountdownTimer />);
    
    // Verifica que inicialmente muestra el mensaje de instrucción
    expect(screen.getByText("Ingresa los segundos para comenzar")).toBeInTheDocument();
    
    // Verifica que el input está presente
    const input = screen.getByPlaceholderText("Segundos");
    expect(input).toBeInTheDocument();
    
    // Verifica que el botón iniciar está presente
    const startButton = screen.getByRole("button", { name: /Iniciar/i });
    expect(startButton).toBeInTheDocument();
  });

  test("disminuye en intervalos de un segundo", async () => {
    render(<CountdownTimer />);
    
    const input = screen.getByPlaceholderText("Segundos");
    const startButton = screen.getByRole("button", { name: /Iniciar/i });
    
    // Ingresa 5 segundos
    fireEvent.change(input, { target: { value: "5" } });
    fireEvent.click(startButton);
    
    // Verifica que se muestra el tiempo inicial
    expect(screen.getByText("00:05")).toBeInTheDocument();
    
    // Avanza 1 segundo
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    
    // Verifica que disminuyó a 4 segundos
    expect(screen.getByText("00:04")).toBeInTheDocument();
    
    // Avanza otro segundo
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    
    // Verifica que disminuyó a 3 segundos
    expect(screen.getByText("00:03")).toBeInTheDocument();
  });

  test("se detiene en 0", async () => {
    render(<CountdownTimer />);
    
    const input = screen.getByPlaceholderText("Segundos");
    const startButton = screen.getByRole("button", { name: /Iniciar/i });
    
    // Ingresa 2 segundos
    fireEvent.change(input, { target: { value: "2" } });
    fireEvent.click(startButton);
    
    // Verifica tiempo inicial
    expect(screen.getByText("00:02")).toBeInTheDocument();
    
    // Avanza 1 segundo
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    
    expect(screen.getByText("00:01")).toBeInTheDocument();
    
    // Avanza otro segundo (debería llegar a 0)
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    
    // Verifica que se detuvo y muestra mensaje
    expect(screen.getByText("¡Tiempo agotado!")).toBeInTheDocument();
    
    // Verifica que el botón iniciar se habilita de nuevo
    expect(startButton).not.toBeDisabled();
  });

  test("no permite iniciar con valores inválidos", () => {
    render(<CountdownTimer />);
    
    const input = screen.getByPlaceholderText("Segundos");
    const startButton = screen.getByRole("button", { name: /Iniciar/i });
    
    // Verifica que el botón está deshabilitado inicialmente
    expect(startButton).toBeDisabled();
    
    // Ingresa valor negativo
    fireEvent.change(input, { target: { value: "-1" } });
    expect(startButton).toBeDisabled();
    
    // Ingresa 0
    fireEvent.change(input, { target: { value: "0" } });
    expect(startButton).toBeDisabled();
    
    // Ingresa texto
    fireEvent.change(input, { target: { value: "abc" } });
    expect(startButton).toBeDisabled();
    
    // Ingresa valor válido
    fireEvent.change(input, { target: { value: "5" } });
    expect(startButton).not.toBeDisabled();
  });

  test("formato de tiempo con horas", () => {
    render(<CountdownTimer />);
    
    const input = screen.getByPlaceholderText("Segundos");
    const startButton = screen.getByRole("button", { name: /Iniciar/i });
    
    // Ingresa 3661 segundos (1 hora, 1 minuto, 1 segundo)
    fireEvent.change(input, { target: { value: "3661" } });
    fireEvent.click(startButton);
    
    expect(screen.getByText("01:01:01")).toBeInTheDocument();
  });

  test("botón resetear funciona correctamente", () => {
    render(<CountdownTimer />);
    
    const input = screen.getByPlaceholderText("Segundos");
    const startButton = screen.getByRole("button", { name: /Iniciar/i });
    
    // Inicia el contador
    fireEvent.change(input, { target: { value: "10" } });
    fireEvent.click(startButton);
    
    expect(screen.getByText("00:10")).toBeInTheDocument();
    
    // Busca y hace clic en el botón resetear
    const resetButton = screen.getByRole("button", { name: /Resetear/i });
    fireEvent.click(resetButton);
    
    // Verifica que volvió al estado inicial
    expect(screen.getByText("Ingresa los segundos para comenzar")).toBeInTheDocument();
    expect(startButton).not.toBeDisabled();
    expect(input).not.toBeDisabled();
  });

  test("input se deshabilita durante la cuenta regresiva", () => {
    render(<CountdownTimer />);
    
    const input = screen.getByPlaceholderText("Segundos");
    const startButton = screen.getByRole("button", { name: /Iniciar/i });
    
    fireEvent.change(input, { target: { value: "5" } });
    fireEvent.click(startButton);
    
    // Verifica que el input se deshabilitó
    expect(input).toBeDisabled();
    
    // Avanza el tiempo hasta que termine
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    
    // Verifica que el input se habilitó de nuevo
    expect(input).not.toBeDisabled();
  });

  test("limpia intervalos al desmontar", () => {
    const clearIntervalSpy = jest.spyOn(global, 'clearInterval');
    
    const { unmount } = render(<CountdownTimer />);
    
    const input = screen.getByPlaceholderText("Segundos");
    const startButton = screen.getByRole("button", { name: /Iniciar/i });
    
    fireEvent.change(input, { target: { value: "5" } });
    fireEvent.click(startButton);
    
    unmount();
    
    expect(clearIntervalSpy).toHaveBeenCalled();
    
    clearIntervalSpy.mockRestore();
  });
});
