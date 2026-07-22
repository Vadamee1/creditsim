# CreditSim

Frontend en **React + TypeScript** para simular tablas de amortización de créditos, consumiendo la API de CreditSim.

Repo del backend: [github.com/Vadamee1/creditsim-api](https://github.com/Vadamee1/creditsim-api)

**Demo desplegada:** https://creditsim-six.vercel.app

---

## Stack técnico

- **React 18** + **TypeScript**
- **Vite** — build tool
- Sin librerías de estado externas (Context/Redux) — el alcance no lo requiere, se maneja con hooks nativos

## Arquitectura

```
src/
├── App.tsx                        # composición y orquestación de estado
├── types/
│   └── simulacion.ts               # tipos, espejo de los schemas Pydantic del backend
├── api/
│   └── creditsim.ts                 # cliente HTTP aislado
├── hooks/
│   ├── useFormPersistence.ts        # persistencia del formulario en localStorage
│   └── useSimulation.ts             # estado del resultado (cálculo, loading, error, invalidación)
├── components/
│   ├── SimulationForm.tsx           # formulario (componente presentacional)
│   └── AmortizationTable.tsx        # tabla de resultados (componente presentacional)
└── styles.css
```

**Principio de diseño:** separación entre estado del formulario y estado del resultado calculado. Viven en hooks independientes (`useFormPersistence` / `useSimulation`) para poder invalidar uno sin afectar al otro — ver más abajo.

---

## Requerimientos funcionales cubiertos

### 1. Formulario y tabla de resultados
Formulario con `monto`, `tasa_anual` y `plazo_meses` que consume `POST /api/simulate` y renderiza la tabla de amortización devuelta.

### 2. Persistencia del formulario (localStorage)
Los valores del formulario se guardan en `localStorage` en cada cambio (`useFormPersistence`), y se restauran automáticamente si el usuario cierra la pestaña y vuelve a abrirla.

### 3. Invalidación de resultados al cambiar "Monto"
Si el usuario cambia el campo **Monto**, la tabla de resultados desaparece inmediatamente, obligando a un nuevo click en "Calcular". Esta regla se maneja explícitamente en el manejador de cambio del campo (`App.tsx`), no mediante un `useEffect` reactivo — se prefirió así para mantener la causalidad explícita y evitar cascadas de renders innecesarias.

```ts
function handleFieldChange(field: keyof SimulacionFormData, value: string) {
  setForm((prev) => ({ ...prev, [field]: value }));
  if (field === "monto") {
    invalidar(); // limpia la tabla, no afecta el resto del formulario
  }
}
```

Nótese que el estado del formulario y el estado del resultado son independientes: cambiar `tasa_anual` o `plazo_meses` **no** invalida la tabla, solo `monto` lo hace, según el requerimiento del enunciado.

---

## Cómo correrlo localmente

```bash
npm install
cp .env.example .env       # ajusta VITE_API_URL si es necesario
npm run dev
```

La app queda disponible en `http://localhost:5173`.

### Variables de entorno

| Variable | Descripción | Default (local) |
|---|---|---|
| `VITE_API_URL` | URL base de la API (incluye el prefijo `/api`) | `http://localhost:8000/api` |

En producción, `VITE_API_URL` apunta a la API desplegada en Render:
```
VITE_API_URL=https://creditsim-api-7p2c.onrender.com/api
```

---

## Checklist de prueba manual

1. Llenar el formulario y calcular → debe aparecer la tabla.
2. Cerrar/recargar la pestaña → los campos del formulario deben conservar los valores ingresados.
3. Con una tabla visible, cambiar el campo "Monto" → la tabla debe desaparecer de inmediato, sin esperar respuesta del servidor.
4. La tabla solo debe reaparecer al volver a dar click en "Calcular".
5. Apagar/desconectar la API → debe mostrarse un mensaje de error legible, sin que la app crashee.

---

## Despliegue

Desplegado en **Vercel**:

| Configuración | Valor |
|---|---|
| Root Directory | `.` (raíz del repo, ya que este repo contiene solo el frontend) |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |