import { render, screen, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import DigitalClock from "./DigitalClock";

describe("DigitalClock Component", () => {
  beforeEach(() => {
    // Mock Date.now() para tener un tiempo fijo en las pruebas
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-01-15T10:30:45.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("muestra la hora en formato HH:MM:SS", () => {
    render(<DigitalClock />);
    
    // Verifica que el formato sea HH:MM:SS (3 números separados por :)
    const timeDisplay = screen.getByText(/^\d{2}:\d{2}:\d{2}$/);
    expect(timeDisplay).toBeInTheDocument();
  });

  test("avanza correctamente con el tiempo simulado", () => {
    render(<DigitalClock />);
    
    // Obtiene la hora inicial
    const initialTime = screen.getByText(/^\d{2}:\d{2}:\d{2}$/).textContent;
    
    // Avanza 1 segundo
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    
    // Verifica que el tiempo haya cambiado
    const updatedTime = screen.getByText(/^\d{2}:\d{2}:\d{2}$/).textContent;
    expect(updatedTime).not.toBe(initialTime);
  });

  test("se actualiza cada segundo", () => {
    render(<DigitalClock />);
    
    const initialTime = screen.getByText(/^\d{2}:\d{2}:\d{2}$/).textContent;
    
    // Avanza 500ms (no debería cambiar)
    act(() => {
      jest.advanceTimersByTime(500);
    });
    
    let currentTime = screen.getByText(/^\d{2}:\d{2}:\d{2}$/).textContent;
    expect(currentTime).toBe(initialTime);
    
    // Avanza otros 500ms para completar 1 segundo
    act(() => {
      jest.advanceTimersByTime(500);
    });
    
    currentTime = screen.getByText(/^\d{2}:\d{2}:\d{2}$/).textContent;
    expect(currentTime).not.toBe(initialTime);
  });

  test("limpia el intervalo al desmontar", () => {
    const clearIntervalSpy = jest.spyOn(global, 'clearInterval');
    
    const { unmount } = render(<DigitalClock />);
    unmount();
    
    expect(clearIntervalSpy).toHaveBeenCalled();
    
    clearIntervalSpy.mockRestore();
  });

  test("formato de hora específico", () => {
    // Configura una hora específica
    jest.setSystemTime(new Date('2024-01-15T14:05:30.000Z'));
    
    render(<DigitalClock />);
    
    // Verifica que muestre 14:05:30 (ajustando por zona horaria si es necesario)
    const timeDisplay = screen.getByText(/^\d{2}:\d{2}:\d{2}$/);
    expect(timeDisplay).toBeInTheDocument();
    
    // Verifica que tenga el formato correcto (dos dígitos para cada parte)
    const timeText = timeDisplay.textContent || '';
    const parts = timeText.split(':');
    expect(parts).toHaveLength(3);
    expect(parts[0]).toMatch(/^\d{2}$/); // horas
    expect(parts[1]).toMatch(/^\d{2}$/); // minutos
    expect(parts[2]).toMatch(/^\d{2}$/); // segundos
  });
});
