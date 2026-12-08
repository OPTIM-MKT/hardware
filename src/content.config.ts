import { defineCollection } from "astro:content";
import { z } from "zod";
import { glob } from "astro/loaders";
import { PRODUCT_SECTION_IDS } from "./constants/product-sections";

const productos = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/productos",
    // El id es el nombre del archivo (sin subcarpeta): las fichas se ordenan en
    // carpetas por marca, pero la URL sigue siendo /productos/<slug>.
    generateId: ({ entry }) =>
      entry.replace(/^.*\//, "").replace(/\.md$/, ""),
  }),
  schema: z.object({
    nombre: z.string(),
    marca: z.string(),
    marcaLogo: z.string().optional(),
    descripcion: z.string(),
    descripcionLarga: z.string().optional(),
    imagen: z.string().optional(),
    galeria: z.array(z.string()).default([]),
    categoria: z.string(),
    subcategoria: z.string().optional(),
    // Sección del menú del home. Opcional: si falta, se deriva de `categoria`.
    seccion: z.enum(PRODUCT_SECTION_IDS).optional(),
    tags: z.array(z.string()).default([]),
    caracteristicas: z.array(z.string()).default([]),
    especificaciones: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .default([]),
    sku: z.string().optional(),
    // Números de parte de las configuraciones agrupadas en esta ficha
    // (resolución, conectividad, medidas…). Se muestran y se pueden buscar.
    numerosDeParte: z.array(z.string()).default([]),
    disponible: z.boolean().default(true),
    destacado: z.boolean().default(false),
    nuevo: z.boolean().default(false),
    // Posición dentro de "Lo más vendido en…" de su sección (1 = primero).
    // Los productos sin valor completan la lista después de los rankeados.
    rankingVentas: z.number().int().positive().optional(),
  }),
});

const blogs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blogs" }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    fecha: z.coerce.date(),
    autor: z.string().default("Hard-Ware"),
    portada: z.string().optional(),
    tags: z.array(z.string()).default([]),
    categoria: z.string().optional(),
    destacado: z.boolean().default(false),
    tiempoLectura: z.number().optional(),
  }),
});

export const collections = { productos, blogs };
