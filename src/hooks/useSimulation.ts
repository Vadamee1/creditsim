import { useState } from "react";
import { simulate } from "../api/creditsim";
import type { SimulacionRequest, SimulacionResponse } from "../types/simulacion";

interface UseSimulationResult {
  resultado: SimulacionResponse | null;
  loading: boolean;
  error: string | null;
  calcular: (datos: SimulacionRequest) => Promise<void>;
  invalidar: () => void;
}

export function useSimulation(): UseSimulationResult {
  const [resultado, setResultado] = useState<SimulacionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function calcular(datos: SimulacionRequest): Promise<void> {
    setLoading(true);
    setError(null);
    try {
      const data = await simulate(datos);
      setResultado(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
      setResultado(null);
    } finally {
      setLoading(false);
    }
  }

  function invalidar(): void {
    setResultado(null);
  }

  return { resultado, loading, error, calcular, invalidar };
}