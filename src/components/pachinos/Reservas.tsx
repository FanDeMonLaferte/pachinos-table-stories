import { useEffect, useState } from "react";
import { CheckCircle2, Trash2 } from "lucide-react";
import { reservaSchema, generarFolio, type Reserva } from "@/lib/reservas";

const KEY = "pachinos-reservas";
const vacio = { nombre: "", telefono: "", fecha: "", hora: "", personas: "2", zona: "Interior", comentarios: "" };
const campo = "w-full rounded-md border border-input bg-card px-3 py-2.5 text-foreground outline-none focus:ring-2 focus:ring-ring";

export function Reservas() {
  const [form, setForm] = useState(vacio);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [confirmada, setConfirmada] = useState<Reserva | null>(null);
  const [guardada, setGuardada] = useState(false);
  const [historial, setHistorial] = useState<Reserva[]>([]);

  useEffect(() => {
    try { setHistorial(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch { /* vacío */ }
  }, []);

  const persistir = (lista: Reserva[]) => { setHistorial(lista); localStorage.setItem(KEY, JSON.stringify(lista)); };
  const set = (k: keyof typeof vacio) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: k === "telefono" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value });

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const r = reservaSchema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) { const k = String(i.path[0]); errs[k] ??= i.message; }
      setErrores(errs); return;
    }
    setErrores({}); setGuardada(false);
    setConfirmada({ ...r.data, folio: generarFolio(), creada: new Date().toISOString() });
  };

  const hoy = new Date().toISOString().slice(0, 10);
  const Err = ({ k }: { k: string }) => errores[k] ? <p className="mt-1 text-sm text-destructive">{errores[k]}</p> : null;

  return (
    <section id="reservar" className="bg-muted py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-center text-sm font-bold uppercase tracking-[0.3em] text-primary">Reservaciones</p>
        <h2 className="mt-2 text-center text-5xl font-semibold">Reserva tu Mesa</h2>

        <div className="mt-10 rounded-xl bg-card p-6 shadow-warm sm:p-10">
          {confirmada ? (
            <div className="text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
              <h3 className="mt-3 text-3xl font-semibold">¡Reserva confirmada!</h3>
              <p className="mt-1 text-muted-foreground">Tu folio es</p>
              <p className="font-display text-4xl font-bold text-primary">{confirmada.folio}</p>
              <dl className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-x-4 gap-y-2 text-left text-sm">
                {[["Nombre", confirmada.nombre], ["Teléfono", confirmada.telefono], ["Fecha", confirmada.fecha], ["Hora", confirmada.hora],
                  ["Personas", String(confirmada.personas)], ["Zona", confirmada.zona], ["Comentarios", confirmada.comentarios || "—"]].map(([k, v]) => (
                  <div key={k} className="contents"><dt className="font-bold">{k}</dt><dd className="break-words">{v}</dd></div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button disabled={guardada} onClick={() => { persistir([confirmada, ...historial]); setGuardada(true); }}
                  className="rounded-md bg-primary px-5 py-2.5 font-bold text-primary-foreground transition hover:opacity-90 disabled:opacity-50">
                  {guardada ? "Guardada en historial" : "Guardar en historial"}
                </button>
                <button onClick={() => { setConfirmada(null); setForm(vacio); }}
                  className="rounded-md border border-primary px-5 py-2.5 font-bold text-primary transition hover:bg-primary/10">
                  Hacer otra reserva
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={enviar} noValidate className="grid gap-5 sm:grid-cols-2">
              <label className="sm:col-span-2"><span className="mb-1 block font-bold">Nombre completo *</span>
                <input className={campo} value={form.nombre} onChange={set("nombre")} maxLength={100} /><Err k="nombre" /></label>
              <label><span className="mb-1 block font-bold">Teléfono (10 dígitos) *</span>
                <input className={campo} inputMode="numeric" value={form.telefono} onChange={set("telefono")} placeholder="3731234567" /><Err k="telefono" /></label>
              <label><span className="mb-1 block font-bold">Número de personas *</span>
                <select className={campo} value={form.personas} onChange={set("personas")}>
                  {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                </select><Err k="personas" /></label>
              <label><span className="mb-1 block font-bold">Fecha *</span>
                <input type="date" min={hoy} className={campo} value={form.fecha} onChange={set("fecha")} /><Err k="fecha" /></label>
              <label><span className="mb-1 block font-bold">Hora *</span>
                <input type="time" min="08:00" max="22:30" className={campo} value={form.hora} onChange={set("hora")} /><Err k="hora" /></label>
              <fieldset className="sm:col-span-2"><legend className="mb-2 font-bold">Zona preferida *</legend>
                <div className="flex gap-3">{["Interior", "Terraza"].map((z) => (
                  <label key={z} className={`flex-1 cursor-pointer rounded-md border px-4 py-3 text-center font-bold transition ${form.zona === z ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card"}`}>
                    <input type="radio" name="zona" value={z} checked={form.zona === z} onChange={set("zona")} className="sr-only" />{z}
                  </label>))}</div><Err k="zona" /></fieldset>
              <label className="sm:col-span-2"><span className="mb-1 block font-bold">Comentarios o alergias</span>
                <textarea rows={3} maxLength={500} className={campo} value={form.comentarios} onChange={set("comentarios")} /><Err k="comentarios" /></label>
              <button type="submit" className="rounded-md bg-primary py-3 text-lg font-bold text-primary-foreground transition hover:opacity-90 sm:col-span-2">
                Confirmar reserva
              </button>
            </form>
          )}
        </div>

        <div className="mt-12">
          <h3 className="text-3xl font-semibold">Historial de reservas</h3>
          {historial.length === 0 ? <p className="mt-2 text-muted-foreground">Aún no tienes reservas guardadas.</p> : (
            <ul className="mt-4 space-y-3">{historial.map((r) => (
              <li key={r.folio + r.creada} className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card p-4">
                <div><p className="font-bold text-primary">{r.folio} · {r.nombre}</p>
                  <p className="text-sm text-muted-foreground">{r.fecha} a las {r.hora} · {r.personas} pers. · {r.zona}</p></div>
                <button aria-label="Eliminar reserva" onClick={() => persistir(historial.filter((x) => x !== r))} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-5 w-5" /></button>
              </li>))}</ul>
          )}
        </div>
      </div>
    </section>
  );
}
