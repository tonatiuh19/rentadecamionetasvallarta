import { PropsWithChildren, useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Logo({ isScrolled }: { isScrolled?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2">
      <div className="h-9 w-9 rounded-md bg-primary/10 flex items-center justify-center ring-1 ring-primary/20">
        <span className="text-lg font-black text-primary">RV</span>
      </div>
    </Link>
  );
}

function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Get the hero section buttons position (approximately 400px from top)
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-40 w-full transition-all duration-300",
        isScrolled
          ? "border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60"
          : "bg-transparent border-transparent",
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Logo isScrolled={isScrolled} />
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a
            href="#servicios"
            className={cn(
              "hover:text-foreground transition",
              isScrolled
                ? "text-foreground/80"
                : "text-white/80 hover:text-white",
            )}
          >
            Servicios
          </a>
          <a
            href="#flota"
            className={cn(
              "hover:text-foreground transition",
              isScrolled
                ? "text-foreground/80"
                : "text-white/80 hover:text-white",
            )}
          >
            Flota
          </a>
          <a
            href="#precios"
            className={cn(
              "hover:text-foreground transition",
              isScrolled
                ? "text-foreground/80"
                : "text-white/80 hover:text-white",
            )}
          >
            Precios
          </a>
          <a
            href="#reservar"
            className={cn(
              "hover:text-foreground transition",
              isScrolled
                ? "text-foreground/80"
                : "text-white/80 hover:text-white",
            )}
          >
            Reservar
          </a>
          <a
            href="/mi-reserva"
            className={cn(
              "hover:text-foreground transition",
              isScrolled
                ? "text-foreground/80"
                : "text-white/80 hover:text-white",
            )}
          >
            Mi reserva
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#reservar">
            <Button
              variant="outline"
              size="sm"
              className={cn(
                "transition-all",
                isScrolled
                  ? "border-primary/30 text-primary hover:bg-primary/10"
                  : "border-white/50 text-white hover:bg-white/20 bg-white/10 backdrop-blur-sm",
              )}
            >
              Reservar
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-10 grid gap-8 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            Renta ejecutiva de camionetas de lujo en Puerto Vallarta y Bahía de
            Banderas. Servicio puntual, seguro y profesional.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contacto</h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>
              WhatsApp:{" "}
              <a
                className="text-primary hover:underline"
                href="https://wa.me/523221234567"
                target="_blank"
                rel="noreferrer"
              >
                +52 322 123 4567
              </a>
            </li>
            <li>
              Teléfono:{" "}
              <a
                className="text-primary hover:underline"
                href="tel:+523221234567"
              >
                +52 322 123 4567
              </a>
            </li>
            <li>
              Correo:{" "}
              <a
                className="text-primary hover:underline"
                href="mailto:contacto@rentadecamionetasvallarta.com"
              >
                contacto@rentadecamionetasvallarta.com
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Cobertura</h4>
          <p className="text-sm text-muted-foreground">
            Aeropuerto PVR, Zona Hotelera, Marina Vallarta, Nuevo Vallarta,
            Punta Mita, Sayulita, San Pancho, Mismaloya y más.
          </p>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-6 text-xs text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} rentadecamionetasvallarta</p>
          <p>Hecho con profesionalismo en México</p>
        </div>
      </div>
    </footer>
  );
}

export default function SiteLayout({ children }: PropsWithChildren) {
  return (
    <div className={cn("min-h-dvh flex flex-col")}>
      <SiteHeader />
      <main className="flex-1">{children ?? <Outlet />}</main>
      <SiteFooter />
    </div>
  );
}
