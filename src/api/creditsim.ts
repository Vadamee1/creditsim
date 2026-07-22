import type { SimulacionRequest, SimulacionResponse } from "../types/simulacion";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export async function simulate(
  payload: SimulacionRequest
): Promise<SimulacionResponse> {
  const response = await fetch(`${API_URL}/simulate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.detail ?? `Error ${response.status}`);
  }

  return response.json() as Promise<SimulacionResponse>;
}