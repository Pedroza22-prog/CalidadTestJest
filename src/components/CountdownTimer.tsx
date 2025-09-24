import { useState, useEffect } from "react";

export default function CountdownTimer() {
  const [inputSeconds, setInputSeconds] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, timeLeft]);

  const handleStart = () => {
    const seconds = parseInt(inputSeconds, 10);
    if (seconds > 0 && !isNaN(seconds)) {
      setTimeLeft(seconds);
      setIsRunning(true);
      setIsFinished(false);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(0);
    setInputSeconds("");
    setIsFinished(false);
  };

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-bold">Contador Regresivo</h1>
      
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-2">
          <input
            type="number"
            value={inputSeconds}
            onChange={(e) => setInputSeconds(e.target.value)}
            placeholder="Segundos"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="1"
            disabled={isRunning}
          />
          <button
            onClick={handleStart}
            disabled={!inputSeconds || isRunning || parseInt(inputSeconds) <= 0}
            className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Iniciar
          </button>
        </div>

        {timeLeft > 0 && (
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
          >
            Resetear
          </button>
        )}
      </div>

      <div className="text-center">
        {timeLeft > 0 ? (
          <div className="text-6xl font-mono font-bold text-blue-600 bg-gray-100 px-8 py-6 rounded-lg shadow-lg">
            {formatTime(timeLeft)}
          </div>
        ) : (
          <div className="text-2xl text-gray-500">
            {isFinished ? "¡Tiempo agotado!" : "Ingresa los segundos para comenzar"}
          </div>
        )}
      </div>
    </div>
  );
}
