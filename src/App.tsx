import { useFormPersistence } from "./hooks/useFormPersistence";
import { useSimulation } from "./hooks/useSimulation";
import { SimulationForm } from "./components/SimulationForm";
import type { SimulacionFormData } from "./types/simulacion";
import "./styles.css";
import { AmortizationTable } from "./components/AmortizationTable";

function App() {
  const [form, setForm] = useFormPersistence();
  const { resultado, loading, error, calcular, invalidar } = useSimulation();

  function handleFieldChange(field: keyof SimulacionFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));

    if (field === "monto") {
      invalidar();
    }
  }

  function handleSubmit() {
    calcular({
      monto: parseFloat(form.monto),
      tasa_anual: parseFloat(form.tasa_anual),
      plazo_meses: parseInt(form.plazo_meses, 10),
    });
  }

  return (
    <div className="app">
      <h1>CreditSim</h1>

      <SimulationForm
        form={form}
        onFieldChange={handleFieldChange}
        onSubmit={handleSubmit}
        loading={loading}
      />

      {error && <p className="error">Error: {error}</p>}

      <AmortizationTable tabla={resultado?.tabla} />
    </div>
  );
}

export default App;