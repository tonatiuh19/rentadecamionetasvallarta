import ReservationWizard from "@/components/ReservationWizard";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Star, ShieldCheck, Clock, Car } from "lucide-react";

export default function Index() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#reservar") setOpen(true);
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_10%_10%,hsl(var(--primary)/0.15),transparent_50%),radial-gradient(60%_50%_at_90%_10%,hsl(var(--primary)/0.15),transparent_50%),linear-gradient(to_bottom_right,#0b0f14,#0b0f14_30%,#0b1220)]" />
        <div className="pointer-events-none absolute -top-24 -left-24 h-[500px] w-[500px] rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />
        <div className="container pt-20 pb-16 sm:pt-24 sm:pb-24">
          <div className="text-white text-center mx-auto max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Servicio
              ejecutivo certificado
            </div>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight">
              Camionetas ejecutivas de lujo
              <span className="block text-white/80 text-2xl sm:text-3xl lg:text-3xl xl:text-4xl mt-1">
                con chofer o sin chofer
              </span>
            </h1>
            <p className="mt-4 text-white/80 text-base sm:text-lg max-w-2xl mx-auto">
              Suburban, Yukon y Escalade para traslados, renta por día, por hora
              o por fragmento (12 h). Puntualidad, discreción y trato VIP.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => setOpen(true)}
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground shadow hover:bg-primary/90 w-full sm:w-auto"
              >
                Reservar ahora
              </button>
              <a href="#flota" className="inline-flex w-full sm:w-auto">
                <button className="inline-flex h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-6 text-base font-semibold text-white hover:bg-white/10 w-full">
                  Ver flota
                </button>
              </a>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-white/80">
              <div className="text-sm inline-flex items-center gap-1">
                <Clock className="h-4 w-4" /> Atención 24/7
              </div>
            </div>
            <div className="mt-6 relative mask-fade-x overflow-hidden">
              <div className="animate-marquee flex gap-2 sm:gap-3 whitespace-nowrap text-xs">
                {[
                  "Aeropuerto PVR",
                  "Zona Hotelera",
                  "Marina Vallarta",
                  "Nuevo Vallarta",
                  "Punta Mita",
                  "Sayulita",
                  "San Pancho",
                  "Mismaloya",
                  "Conchas Chinas",
                  "Centro PV",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/20 bg-white/5 px-2 sm:px-3 py-1 text-white/80 text-xs whitespace-nowrap"
                  >
                    {t}
                  </span>
                ))}
                {[
                  "Aeropuerto PVR",
                  "Zona Hotelera",
                  "Marina Vallarta",
                  "Nuevo Vallarta",
                  "Punta Mita",
                  "Sayulita",
                  "San Pancho",
                  "Mismaloya",
                  "Conchas Chinas",
                  "Centro PV",
                ].map((t) => (
                  <span
                    key={t + "-2"}
                    className="rounded-full border border-white/20 bg-white/5 px-2 sm:px-3 py-1 text-white/80 text-xs whitespace-nowrap"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="container py-16">
        <div className="grid gap-8 lg:gap-10 lg:grid-cols-2 items-start">
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Servicios
            </h2>
            <p className="text-muted-foreground mt-2 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0">
              Soluciones de movilidad ejecutiva y de lujo en Puerto Vallarta y
              Bahía de Banderas: renta por día (24 h), por fragmento (12 h), por
              hora y traslados punto a punto. Puedes elegir con o sin chofer.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground max-w-2xl mx-auto lg:mx-0 text-left">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                Rutas frecuentes: Aeropuerto PVR, Zona Hotelera, Marina, Nuevo
                Vallarta, Punta Mita, Sayulita, Mismaloya y más.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                Unidades premium: Suburban, Yukon y Escalade con seguros y
                permisos vigentes.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                Con chofer, el precio incrementa por el servicio ejecutivo y
                horas incluidas.
              </li>
            </ul>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => setOpen(true)}
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground shadow hover:bg-primary/90 w-full sm:w-auto"
              >
                Reservar ahora
              </button>
              <a href="#flota" className="text-sm text-primary hover:underline">
                Conoce la flota
              </a>
            </div>
          </div>
          <div className="grid gap-4 max-w-lg mx-auto lg:max-w-none">
            <div className="rounded-xl border p-4 sm:p-6 bg-card">
              <div className="font-semibold text-center lg:text-left">
                Modalidades
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs justify-center lg:justify-start">
                {[
                  "Por día 24 h",
                  "Fragmento 12 h",
                  "Por hora",
                  "Traslados",
                ].map((m) => (
                  <span
                    key={m}
                    className="rounded-full border px-3 py-1 bg-muted/50"
                  >
                    {m}
                  </span>
                ))}
                {["Con chofer", "Sin chofer"].map((m) => (
                  <span
                    key={m}
                    className="rounded-full border px-3 py-1 bg-muted/50"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border p-4 sm:p-6 bg-card">
              <div className="font-semibold text-center lg:text-left">
                Incluye
              </div>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground text-center lg:text-left">
                <div>Agua y A/C independiente</div>
                <div>Espacio para equipaje</div>
                <div>Rastreo y seguridad</div>
                <div>Atención 24/7</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flota */}
      <section id="flota" className="container py-16">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Nuestra flota
          </h2>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base max-w-2xl mx-auto">
            Camionetas amplias y discretas, con interiores de lujo, A/C
            independiente y espacio para equipaje.
          </p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              n: "Chevrolet Suburban",
              d: "Hasta 7 pasajeros • Amplio equipaje",
            },
            { n: "GMC Yukon", d: "Hasta 7 pasajeros • Confort premium" },
            { n: "Cadillac Escalade", d: "Hasta 7 pasajeros • Lujo ejecutivo" },
          ].map((v) => (
            <div key={v.n} className="rounded-xl border bg-card shadow-sm">
              <div className="aspect-[16/9] rounded-t-xl bg-gradient-to-br from-slate-200 to-slate-100" />
              <div className="p-4 sm:p-5 text-center">
                <div className="font-semibold text-sm sm:text-base">{v.n}</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {v.d}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reservar */}
      <section id="precios" className="container py-16">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Reserva al instante
          </h2>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base max-w-2xl mx-auto">
            Selecciona tu servicio y vehículo. Con chofer el precio incrementa.
          </p>
          <div className="mt-8">
            <button
              onClick={() => setOpen(true)}
              className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground shadow hover:bg-primary/90 w-full sm:w-auto"
            >
              Reservar ahora
            </button>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="container py-16">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Cómo funciona
          </h2>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "Elige", d: "Selecciona servicio y camioneta" },
            { t: "Reserva", d: "Ingresa tus datos y fecha" },
            { t: "Disfruta", d: "Chofer puntual y trato VIP" },
          ].map((s, i) => (
            <div key={s.t} className="rounded-xl border p-4 sm:p-6 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-primary">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="mt-2 font-semibold text-sm sm:text-base">
                {s.t}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Opiniones */}
      <section className="container py-16">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Opiniones de clientes
          </h2>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { n: "María", c: "Servicio impecable, camioneta limpia y puntual" },
            { n: "Luis", c: "Traslado aeropuerto-hotel rápido y seguro" },
            { n: "Sofía", c: "La Escalade está espectacular, súper cómoda" },
          ].map((r) => (
            <div
              key={r.n}
              className="rounded-xl border p-4 sm:p-6 bg-card text-center"
            >
              <div className="font-semibold text-sm sm:text-base">{r.n}</div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                "{r.c}".
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="container py-16">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Preguntas frecuentes
          </h2>
        </div>
        <div className="mt-6 space-y-4 max-w-3xl mx-auto">
          <div className="rounded-xl border p-4 sm:p-6">
            <div className="font-medium text-sm sm:text-base">
              ¿Incluye seguros y permisos?
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2">
              Sí, todas nuestras unidades cuentan con seguros, permisos y placas
              correspondientes.
            </p>
          </div>
          <div className="rounded-xl border p-4 sm:p-6">
            <div className="font-medium text-sm sm:text-base">
              ¿Puedo solicitar silla para bebé?
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2">
              Con gusto, solicítalo en tu reserva y confirmaremos
              disponibilidad.
            </p>
          </div>
          <div className="rounded-xl border p-4 sm:p-6">
            <div className="font-medium text-sm sm:text-base">¿Cobertura?</div>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2">
              Puerto Vallarta, Marina, Zona Hotelera, Nuevo Vallarta, Punta
              Mita, Sayulita, Mismaloya y alrededores.
            </p>
          </div>
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent id="reservar" className="max-w-2xl w-full">
          <DialogHeader>
            <DialogTitle>Reserva tu camioneta ejecutiva</DialogTitle>
          </DialogHeader>
          <ReservationWizard />
        </DialogContent>
      </Dialog>
    </>
  );
}
