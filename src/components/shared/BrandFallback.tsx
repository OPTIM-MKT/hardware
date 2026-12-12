import { brandLogo } from "@/constants/brands";

/**
 * Respaldo de imagen de producto: logo de la marca sobre blanco o, si la
 * marca no tiene logo, el de Hard-Ware sobre azul. Llena a su contenedor.
 */
export default function BrandFallback({
  marca,
  size = "md",
}: {
  marca?: string;
  /** sm: miniaturas (carrito); md: tarjetas; lg: ficha de producto. */
  size?: "sm" | "md" | "lg";
}) {
  const logo = brandLogo(marca);
  const width = { sm: "w-4/5", md: "w-3/5", lg: "w-1/2" }[size];
  return (
    <div
      className={`w-full h-full flex items-center justify-center ${
        logo.house ? "bg-primary" : "bg-white"
      }`}
    >
      <img
        src={logo.src}
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className={`${width} max-h-[45%] object-contain ${
          logo.house ? "opacity-90" : "opacity-80"
        }`}
      />
      <span className="sr-only">
        Imagen no disponible{marca ? ` · ${marca}` : ""}
      </span>
    </div>
  );
}
