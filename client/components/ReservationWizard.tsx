import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { calcularPrecio, SERVICES, VEHICLES, ServiceId, VehicleId, formatMXN } from "@/data/services";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

const phoneRegex = /^(\+?\d{1,3})?[\s.-]?\d{2,4}[\s.-]?\d{3}[\s.-]?\d{4}$/;

const cardLuhnValid = (num: string) => {
  const clean = num.replace(/\D/g, "");
  let sum = 0;
  let shouldDouble = false;
  for (let i = clean.length - 1; i >= 0; i--) {
    let digit = parseInt(clean.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return clean.length >= 13 && sum % 10 === 0;
};

const expValid = (exp: string) => {
  const m = exp.match(/^(0?[1-9]|1[0-2])\/(\d{2})$/);
  if (!m) return false;
  const month = parseInt(m[1]);
  const year = 2000 + parseInt(m[2]);
  const now = new Date();
  const lastDay = new Date(year, month, 0);
  return lastDay >= new Date(now.getFullYear(), now.getMonth(), 1);
};

export default function ReservationWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [servicio, setServicio] = useState<ServiceId>("dia");
  const [vehiculo, setVehiculo] = useState<VehicleId>("suburban");

  const [fecha, setFecha] = useState<string>("");
  const [hora, setHora] = useState<string>("");

  const [dias, setDias] = useState(1);
  const [fragmentos, setFragmentos] = useState(1);
  const [horas, setHoras] = useState(4);
  const [traslados, setTraslados] = useState(1);

  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");

  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const total = useMemo(() => {
    return calcularPrecio({ servicio, vehiculo, dias, fragmentos, horas, traslados });
  }, [servicio, vehiculo, dias, fragmentos, horas, traslados]);

  const baseSchema = z.object({
    nombre: z.string().min(2, "Nombre requerido"),
    telefono: z.string().regex(phoneRegex, "Ingresa un teléfono válido"),
    correo: z.string().email("Correo inválido").optional().or(z.literal("")),
    fecha: z.string().min(1, "Selecciona una fecha"),
  });

  const step1Valid = () => true;

  const step2Valid = () => {
    if (servicio.startsWith("dia")) return fecha !== "" && dias >= 1;
    if (servicio.startsWith("fragmento")) return fecha !== "" && fragmentos >= 1 && !!hora;
    if (servicio.startsWith("hora")) return fecha !== "" && horas >= 1 && !!hora;
    if (servicio.startsWith("traslado")) return origen !== "" && destino !== "" && traslados >= 1 && !!fecha && !!hora;
    return false;
  };

  const step3Valid = () => {
    const res = baseSchema.safeParse({ nombre, telefono, correo, fecha });
    return res.success;
  };

  const step4Valid = () => cardName.length > 2 && cardLuhnValid(cardNumber) && expValid(cardExp) && /^\d{3,4}$/.test(cardCvc);

  const next = () => {
    if (step === 1 && !step1Valid()) {
      toast.error("Selecciona servicio y vehículo");
      return;
    }
    if (step === 2 && !step2Valid()) {
      toast.error("Completa los datos de la reserva");
      return;
    }
    if (step === 3 && !step3Valid()) {
      toast.error("Verifica tus datos personales");
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const back = () => setStep((s) => Math.max(1, s - 1));

  const pay = () => {
    if (!step4Valid()) {
      toast.error("Información de pago inválida");
      return;
    }
    const payload = { servicio, vehiculo, fecha, hora, dias, fragmentos, horas, traslados, origen, destino, nombre, telefono, correo, total,
      payment: { brand: "VISA", last4: cardNumber.replace(/\D/g, "").slice(-4), holder: cardName, exp: cardExp } };
    try { localStorage.setItem("reservaActual", JSON.stringify({ ...payload, createdAt: Date.now(), status: "pagado" })); } catch {}
    toast.success("Pago exitoso", { description: "Tu reserva ha sido confirmada." });
    navigate("/mi-reserva");
  };

  const Stepper = () => (
    <div className="grid grid-cols-4 gap-2 text-xs">
      {["Servicio","Detalles","Tus datos","Pago"].map((t, i) => (
        <div key={t} className={`rounded-md border p-2 text-center ${step === i+1 ? 'bg-primary/10 border-primary text-primary' : 'bg-muted/40'}`}>{t}</div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="grid gap-4">
      <div>
        <Label>Servicio</Label>
        <Select value={servicio} onValueChange={(v) => setServicio(v as ServiceId)}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Selecciona un servicio" />
          </SelectTrigger>
          <SelectContent>
            {SERVICES.map((s) => (
              <SelectItem key={s.id} value={s.id}>{s.nombre}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Vehículo</Label>
        <RadioGroup className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-3" value={vehiculo} onValueChange={(v) => setVehiculo(v as VehicleId)}>
          {VEHICLES.map((v) => (
            <label key={v.id} className="flex items-center gap-3 rounded-md border p-3 cursor-pointer hover:border-primary">
              <RadioGroupItem value={v.id} />
              <span className="text-sm">{v.nombre}</span>
            </label>
          ))}
        </RadioGroup>
      </div>
    </div>
  );

  const renderStep2 = () => {
    if (servicio === "dia" || servicio === "dia_chofer") {
      return (
        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <Label>Fecha de inicio</Label>
            <Input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>
          <div>
            <Label>Días</Label>
            <Input type="number" min={1} max={30} value={dias} onChange={(e) => setDias(Number(e.target.value))} />
          </div>
          <div>
            <Label>Hora de entrega</Label>
            <Input type="time" value={hora} onChange={(e) => setHora(e.target.value)} />
          </div>
        </div>
      );
    }
    if (servicio === "fragmento" || servicio === "fragmento_chofer") {
      return (
        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <Label>Fecha</Label>
            <Input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>
          <div>
            <Label>Hora de inicio</Label>
            <Input type="time" value={hora} onChange={(e) => setHora(e.target.value)} />
          </div>
          <div>
            <Label>Fragmentos (12 h)</Label>
            <Input type="number" min={1} max={3} value={fragmentos} onChange={(e) => setFragmentos(Number(e.target.value))} />
          </div>
        </div>
      );
    }
    if (servicio === "hora" || servicio === "hora_chofer") {
      return (
        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <Label>Fecha</Label>
            <Input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>
          <div>
            <Label>Hora de inicio</Label>
            <Input type="time" value={hora} onChange={(e) => setHora(e.target.value)} />
          </div>
          <div>
            <Label>Horas</Label>
            <Input type="number" min={1} max={12} value={horas} onChange={(e) => setHoras(Number(e.target.value))} />
          </div>
        </div>
      );
    }
    if (servicio === "traslado" || servicio === "traslado_chofer") {
      return (
        <div className="grid sm:grid-cols-4 gap-3">
          <div className="sm:col-span-2">
            <Label>Origen</Label>
            <Input placeholder="Aeropuerto PVR" value={origen} onChange={(e) => setOrigen(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <Label>Destino</Label>
            <Input placeholder="Hotel / Dirección" value={destino} onChange={(e) => setDestino(e.target.value)} />
          </div>
          <div>
            <Label>Fecha</Label>
            <Input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>
          <div>
            <Label>Hora</Label>
            <Input type="time" value={hora} onChange={(e) => setHora(e.target.value)} />
          </div>
          <div>
            <Label>Traslados</Label>
            <Input type="number" min={1} max={8} value={traslados} onChange={(e) => setTraslados(Number(e.target.value))} />
          </div>
        </div>
      );
    }
    return null;
  };

  const renderStep3 = () => (
    <div className="grid sm:grid-cols-2 gap-3">
      <div className="sm:col-span-2">
        <Label>Nombre completo</Label>
        <Input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" />
      </div>
      <div>
        <Label>Teléfono</Label>
        <Input value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="WhatsApp" />
      </div>
      <div>
        <Label>Correo electrónico (opcional)</Label>
        <Input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="correo@dominio.com" />
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="grid sm:grid-cols-3 gap-4">
      <div className="sm:col-span-2 grid gap-3">
        <div>
          <Label>Nombre en la tarjeta</Label>
          <Input value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Como aparece en la tarjeta" />
        </div>
        <div>
          <Label>Número de tarjeta</Label>
          <Input inputMode="numeric" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="4242 4242 4242 4242" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>Expiración (MM/YY)</Label>
            <Input inputMode="numeric" value={cardExp} onChange={(e) => setCardExp(e.target.value)} placeholder="MM/YY" />
          </div>
          <div>
            <Label>CVC</Label>
            <Input inputMode="numeric" value={cardCvc} onChange={(e) => setCardCvc(e.target.value)} placeholder="CVC" />
          </div>
        </div>
      </div>
      <div className="sm:col-span-1 rounded-lg border p-4 bg-muted/30 h-fit">
        <div className="text-sm text-muted-foreground">Total a pagar</div>
        <div className="text-3xl font-extrabold tracking-tight">{formatMXN(total)}</div>
        <p className="text-xs mt-1 text-muted-foreground">Procesaremos un pago único por el total indicado.</p>
        <Button className="w-full mt-3" onClick={pay}>Pagar y reservar</Button>
      </div>
    </div>
  );

  return (
    <Card id="reservar" className="border-primary/20 shadow-lg">
      <CardHeader>
        <CardTitle>Completa tu reserva</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Stepper />

        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}

        <div className="flex justify-between pt-2">
          <Button variant="outline" onClick={back} disabled={step === 1}>Atrás</Button>
          {step < 4 ? (
            <Button onClick={next}>Continuar</Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
