export interface SimulacionFormData {
  monto: string;
  tasa_anual: string;
  plazo_meses: string;
}

export interface SimulacionRequest {  
  monto: number;
  tasa_anual: number;
  plazo_meses: number;
}

export interface FilaAmortizacion {     
  numero_pago: number;
  cuota: number;
  interes: number;
  capital: number;
  saldo_restante: number;
}

export interface SimulacionResponse {   
  simulacion_id: number;
  tabla: FilaAmortizacion[];
}