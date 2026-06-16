import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatMXN, SERVICES, VEHICLES } from "@/data/services";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface ReservaData {
  servicio: string;
  vehiculo: string;
  fecha?: string;
  hora?: string;
  dias?: number;
  fragmentos?: number;
  horas?: number;
  traslados?: number;
  origen?: string;
  destino?: string;
  nombre: string;
  telefono: string;
  correo?: string;
  total: number;
  createdAt?: number;
}

export default function MiReserva() {
  const [reserva, setReserva] = useState<ReservaData | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const raw = localStorage.getItem("reservaActual");
      if (raw) setReserva(JSON.parse(raw));
    } catch {}
  }, []);

  const servicioLabel = useMemo(() => {
    return SERVICES.find((s) => s.id === (reserva as any)?.servicio)?.nombre;
  }, [reserva]);
  const vehiculoLabel = useMemo(() => {
    return VEHICLES.find((v) => v.id === (reserva as any)?.vehiculo)?.nombre;
  }, [reserva]);

  const confirmar = () => {
    toast.success("Reserva confirmada", { description: "Te llamaremos para ultimar detalles." });
  };

  return (
    <section className="container py-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Mi reserva</h1>
        <p className="text-muted-foreground mt-2">Revisa los detalles de tu reserva. Puedes regresar y editar desde el botón Reservar en la página principal.</p>
      </div>

      {!reserva ? (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Aún no has iniciado una reserva</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Haz clic en “Reservar ahora” en la página principal para crear tu reserva.</p>
            <Button className="mt-4" onClick={() => navigate("/#reservar")}>Ir a reservar</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Detalle de la reserva</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="grid sm:grid-cols-2 gap-2">
                <div><span className="text-muted-foreground">Servicio:</span> {servicioLabel}</div>
                <div><span className="text-muted-foreground">Vehículo:</span> {vehiculoLabel}</div>
                {reserva.fecha && <div><span className="text-muted-foreground">Fecha:</span> {reserva.fecha} {reserva.hora || ""}</div>}
                {typeof reserva.dias === "number" && <div><span className="text-muted-foreground">Días:</span> {reserva.dias}</div>}
                {typeof reserva.fragmentos === "number" && reserva.fragmentos!>0 && <div><span className="text-muted-foreground">Fragmentos (12 h):</span> {reserva.fragmentos}</div>}
                {typeof reserva.horas === "number" && <div><span className="text-muted-foreground">Horas:</span> {reserva.horas}</div>}
                {typeof reserva.traslados === "number" && <div><span className="text-muted-foreground">Traslados:</span> {reserva.traslados}</div>}
                {reserva.origen && <div><span className="text-muted-foreground">Origen:</span> {reserva.origen}</div>}
                {reserva.destino && <div><span className="text-muted-foreground">Destino:</span> {reserva.destino}</div>}
              </div>

              <div className="mt-4 grid sm:grid-cols-2 gap-2">
                <div><span className="text-muted-foreground">Nombre:</span> {reserva.nombre}</div>
                <div><span className="text-muted-foreground">Teléfono:</span> {reserva.telefono}</div>
                {reserva.correo && <div><span className="text-muted-foreground">Correo:</span> {reserva.correo}</div>}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resumen</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold">{formatMXN(reserva.total)}</div>
              { (reserva as any).payment ? (
                <div className="mt-2 text-sm text-muted-foreground">
                  Estado: Pagado · Tarjeta {(reserva as any).payment.brand} •••• {(reserva as any).payment.last4}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground mt-1">Total estimado. Sujeto a disponibilidad y rutas.</p>
              )}
              <div className="flex gap-2 mt-4">
                <Button className="flex-1" onClick={confirmar}>Confirmar</Button>
                <Button variant="outline" className="flex-1" onClick={() => navigate("/#reservar")}>Editar</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
}
