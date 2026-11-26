import { z } from "zod";

export const reservaSchema = z.object({
  nombre: z.string().trim().min(3, "Escribe tu nombre completo").max(100),
  telefono: z.string().trim().regex(/^\d{10}$/, "El teléfono debe tener 10 dígitos"),
  fecha: z.string().min(1, "Selecciona una fecha"),
  hora: z.string().min(1, "Selecciona una hora"),
  personas: z.coerce.number().int().min(1, "Mínimo 1 persona").max(12, "Máximo 12 personas"),
  zona: z.enum(["Interior", "Terraza"], { message: "Elige una zona" }),
  comentarios: z.string().trim().max(500, "Máximo 500 caracteres").optional().default(""),
});

export type Reserva = z.infer<typeof reservaSchema> & { folio: string; creada: string };

export function generarFolio(rand: () => number = Math.random) {
  return `#PACH-${Math.floor(1000 + rand() * 9000)}`;
}
