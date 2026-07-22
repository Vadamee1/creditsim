import type { FilaAmortizacion } from "../types/simulacion";

interface AmortizationTableProps {
  tabla: FilaAmortizacion[] | undefined;
}

export function AmortizationTable({ tabla }: AmortizationTableProps) {
  if (!tabla || tabla.length === 0) return null;

  return (
    <table className="amortization-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Cuota</th>
          <th>Interés</th>
          <th>Capital</th>
          <th>Saldo restante</th>
        </tr>
      </thead>
      <tbody>
        {tabla.map((fila) => (
          <tr key={fila.numero_pago}>
            <td>{fila.numero_pago}</td>
            <td>{fila.cuota.toFixed(2)}</td>
            <td>{fila.interes.toFixed(2)}</td>
            <td>{fila.capital.toFixed(2)}</td>
            <td>{fila.saldo_restante.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}