import { useState, useEffect, type Dispatch, type SetStateAction } from "react";
import type { SimulacionFormData } from "../types/simulacion";

const STORAGE_KEY = "creditsim_form";

const DEFAULT_FORM: SimulacionFormData = {
  monto: "",
  tasa_anual: "",
  plazo_meses: "",
};

export function useFormPersistence(): [
  SimulacionFormData,
  Dispatch<SetStateAction<SimulacionFormData>>
] {
  const [form, setForm] = useState<SimulacionFormData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SimulacionFormData) : DEFAULT_FORM;
    } catch {
      return DEFAULT_FORM;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);

  return [form, setForm];
}