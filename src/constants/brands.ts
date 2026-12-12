/**
 * Marcas representadas y sus logotipos.
 *
 * Fuente única para el panel "Marcas que representamos" y para el respaldo
 * de imagen de producto: cuando una ficha no trae foto (o la foto no carga)
 * se muestra el logo de su marca; si la marca no tiene logo, el de Hard-Ware.
 *
 * Los imports de imagen funcionan tanto en .astro como en islas React: Vite
 * resuelve cada uno a su URL final (`.src`).
 */
import zebra from "@/assets/images/brands/zebra.webp";
import honeywell from "@/assets/images/brands/honeywell.webp";
import connexion from "@/assets/images/brands/3dConnexion.webp";
import citizen from "@/assets/images/brands/citizen.webp";
import ikey from "@/assets/images/brands/iKey.webp";
import inkanto from "@/assets/images/brands/inkanto.webp";
import omron from "@/assets/images/brands/omron.webp";
import panasonic from "@/assets/images/brands/panasonic.webp";
import poly from "@/assets/images/brands/poly.webp";
import proFace from "@/assets/images/brands/proFace.webp";

export interface Brand {
  /** Nombre visible. */
  name: string;
  /** Valor exacto del campo `marca` en las fichas (filtro del catálogo). */
  marca: string;
  logo: ImageMetadata;
}

/** Orden de aparición en el panel de marcas del home. */
export const BRANDS: Brand[] = [
  { name: "Zebra", marca: "Zebra", logo: zebra },
  { name: "Honeywell", marca: "Honeywell", logo: honeywell },
  { name: "3Dconnexion", marca: "3Dconnexion", logo: connexion },
  { name: "iKey", marca: "iKey", logo: ikey },
  { name: "Panasonic", marca: "Panasonic", logo: panasonic },
  { name: "Poly", marca: "Poly", logo: poly },
  { name: "Pro-face", marca: "Pro-face", logo: proFace },
  { name: "Omron", marca: "Omron", logo: omron },
  { name: "Citizen", marca: "Citizen", logo: citizen },
  { name: "Inkanto", marca: "Inkanto", logo: inkanto },
];

export interface FallbackLogo {
  src: string;
  /**
   * true = logotipo de Hard-Ware (trazo blanco): va sobre fondo `primary`.
   * false = logo de marca (trazo oscuro): va sobre blanco.
   */
  house: boolean;
}

/** Logotipo de Hard-Ware en blanco (public/), respaldo final. */
const HOUSE_LOGO: FallbackLogo = { src: "/HWLogo.webp", house: true };

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const LOGO_BY_MARCA = new Map(
  BRANDS.map((b) => [normalize(b.marca), b.logo.src] as const),
);

/** Logo de la marca, o el de Hard-Ware si no la representamos. */
export function brandLogo(marca?: string): FallbackLogo {
  const src = marca && LOGO_BY_MARCA.get(normalize(marca));
  return src ? { src, house: false } : HOUSE_LOGO;
}

/** URL del catálogo filtrado por marca. */
export const brandHref = (marca: string) =>
  `/productos?marca=${encodeURIComponent(marca)}`;
