import type { SimulacionFormData } from "../types/simulacion";

type FormField = keyof SimulacionFormData;

interface SimulationFormProps {
  form: SimulacionFormData;
  onFieldChange: (field: FormField, value: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

export function SimulationForm({
  form,
  onFieldChange,
  onSubmit,
  loading,
}: SimulationFormProps) {
  function handleChange(field: FormField) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      onFieldChange(field, e.target.value);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="simulation-form">
      <label>
        Monto
        <input
          type="number"
          value={form.monto}
          onChange={handleChange("monto")}
          required
          min={1}
        />
      </label>

      <label>
        Tasa anual (ej. 0.24 para 24%)
        <input
          type="number"
          step="0.01"
          value={form.tasa_anual}
          onChange={handleChange("tasa_anual")}
          required
          min={0.01}
        />
      </label>

      <label>
        Plazo (meses)
        <input
          type="number"
          value={form.plazo_meses}
          onChange={handleChange("plazo_meses")}
          required
          min={1}
          max={360}
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "Calculando..." : "Calcular"}
      </button>
    </form>
  );
}