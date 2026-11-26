import { describe, it, expect } from "vitest";
import { reservaSchema, generarFolio } from "./reservas";

const base = { nombre: "Ana López", telefono: "3731234567", fecha: "2026-12-01", hora: "20:00", personas: 4, zona: "Terraza", comentarios: "" };

describe("reservas", () => {
  it("acepta una reserva válida", () => expect(reservaSchema.safeParse(base).success).toBe(true));
  it("rechaza teléfono que no tenga 10 dígitos", () => expect(reservaSchema.safeParse({ ...base, telefono: "37312345" }).success).toBe(false));
  it("rechaza más de 12 personas", () => expect(reservaSchema.safeParse({ ...base, personas: 13 }).success).toBe(false));
  it("rechaza 0 personas", () => expect(reservaSchema.safeParse({ ...base, personas: 0 }).success).toBe(false));
  it("folio con formato #PACH-NNNN", () => {
    expect(generarFolio(() => 0)).toBe("#PACH-1000");
    expect(generarFolio(() => 0.9999)).toMatch(/^#PACH-\d{4}$/);
  });
});
