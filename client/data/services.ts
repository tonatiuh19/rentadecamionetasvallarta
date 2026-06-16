export type VehicleId = "suburban" | "yukon" | "escalade";
export type ServiceId =
  | "dia"
  | "dia_chofer"
  | "fragmento"
  | "fragmento_chofer"
  | "traslado"
  | "traslado_chofer"
  | "hora"
  | "hora_chofer";

export const VEHICLES: { id: VehicleId; nombre: string }[] = [
  { id: "suburban", nombre: "Chevrolet Suburban" },
  { id: "yukon", nombre: "GMC Yukon" },
  { id: "escalade", nombre: "Cadillac Escalade" },
];

export const SERVICES: { id: ServiceId; nombre: string; withChofer: boolean }[] = [
  { id: "dia", nombre: "Renta por día (24 h)", withChofer: false },
  { id: "dia_chofer", nombre: "Renta por día con chofer (24 h)", withChofer: true },
  { id: "fragmento", nombre: "Renta por fragmento de día (12 h)", withChofer: false },
  { id: "fragmento_chofer", nombre: "Renta por fragmento de día con chofer (12 h)", withChofer: true },
  { id: "traslado", nombre: "Renta solo traslado (ej. aeropuerto ↔ hotel)", withChofer: false },
  { id: "traslado_chofer", nombre: "Renta solo traslado con chofer", withChofer: true },
  { id: "hora", nombre: "Renta por hora", withChofer: false },
  { id: "hora_chofer", nombre: "Renta por hora con chofer", withChofer: true },
];

// Tarifas base en MXN (estimadas, ajustables)
export const BASE_RATES: Record<VehicleId, {
  dia: number; // por día 24h
  fragmento: number; // 12h
  hora: number; // por hora
  traslado: number; // viaje simple
}> = {
  suburban: { dia: 4200, fragmento: 2600, hora: 550, traslado: 1200 },
  yukon: { dia: 4500, fragmento: 2800, hora: 600, traslado: 1400 },
  escalade: { dia: 5200, fragmento: 3300, hora: 750, traslado: 1800 },
};

// Incrementos por chofer
export const CHOFER_ADDS = {
  dia: 1500, // por día
  fragmento: 1000, // por 12h
  hora: 250, // por hora
  traslado: 800, // por traslado
};

export function calcularPrecio(params: {
  servicio: ServiceId;
  vehiculo: VehicleId;
  dias?: number;
  fragmentos?: number; // bloques de 12h
  horas?: number;
  traslados?: number; // cantidad de traslados
}): number {
  const rate = BASE_RATES[params.vehiculo];
  switch (params.servicio) {
    case "dia":
      return rate.dia * (params.dias ?? 1);
    case "dia_chofer":
      return (rate.dia + CHOFER_ADDS.dia) * (params.dias ?? 1);
    case "fragmento":
      return rate.fragmento * (params.fragmentos ?? 1);
    case "fragmento_chofer":
      return (rate.fragmento + CHOFER_ADDS.fragmento) * (params.fragmentos ?? 1);
    case "hora":
      return rate.hora * (params.horas ?? 1);
    case "hora_chofer":
      return (rate.hora + CHOFER_ADDS.hora) * (params.horas ?? 1);
    case "traslado":
      return rate.traslado * (params.traslados ?? 1);
    case "traslado_chofer":
      return (rate.traslado + CHOFER_ADDS.traslado) * (params.traslados ?? 1);
  }
}

export const formatMXN = (v: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(v);
