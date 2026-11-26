import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Clock, Menu as MenuIcon, X } from "lucide-react";
import { Reservas } from "@/components/pachinos/Reservas";
import hero from "@/assets/hero.jpg";
import interior from "@/assets/interior.jpg";
import pizzaEspecial from "@/assets/pizza-especial.jpg";
import pepperoni from "@/assets/pizza-pepperoni.jpg";
import parrillada from "@/assets/pizza-parrillada.jpg";
import arrachera from "@/assets/arrachera.jpg";
import hamburguesa from "@/assets/hamburguesa.jpg";
import brownie from "@/assets/brownie.jpg";
import coctel from "@/assets/coctel.jpg";
import chilaquiles from "@/assets/chilaquiles.jpg";
import camarones from "@/assets/camarones.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pachinos Restaurante · Zapotlanejo, Jalisco" },
      { name: "description", content: "Tradición y sabor familiar en Zapotlanejo desde 1996. Cortes, pizzas, desayunos y coctelería. Reserva tu mesa." },
      { property: "og:title", content: "Pachinos Restaurante · Zapotlanejo" },
      { property: "og:description", content: "Tradición y sabor familiar desde 1996. Reserva tu mesa en línea." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categorias = ["Todos", "Desayunos", "Cortes y Mariscos", "Pizzas y Hamburguesas", "Postres y Coctelería"] as const;
const platillos = [
  { n: "Pizza Especial Pachinos", d: "Pepperoni, jamón, champiñones, pimiento y aceitunas sobre masa artesanal.", p: 244, c: "Pizzas y Hamburguesas", img: pizzaEspecial },
  { n: "Pizza Pepperoni Classic", d: "Abundante pepperoni y queso mozzarella gratinado.", p: 229, c: "Pizzas y Hamburguesas", img: pepperoni },
  { n: "Pizza Parrillada", d: "Arrachera, chorizo y pimientos asados al carbón.", p: 299, c: "Pizzas y Hamburguesas", img: parrillada },
  { n: "Hamburguesa Artesanal Pachinos", d: "Carne de res, queso, tocino y papas a la francesa.", p: 185, c: "Pizzas y Hamburguesas", img: hamburguesa },
  { n: "Corte Arrachera de la Casa", d: "Arrachera marinada a la parrilla con guacamole y cebollitas.", p: 320, c: "Cortes y Mariscos", img: arrachera },
  { n: "Camarones al Mojo de Ajo", d: "Camarones salteados en mantequilla y ajo dorado.", p: 285, c: "Cortes y Mariscos", img: camarones },
  { n: "Chilaquiles Pachinos", d: "Rojos o verdes, con huevo estrellado, crema y queso fresco.", p: 135, c: "Desayunos", img: chilaquiles },
  { n: "Brownie con Helado y Tiramisú", d: "Brownie tibio con helado de vainilla y porción de tiramisú.", p: 110, c: "Postres y Coctelería", img: brownie },
  { n: "Coctelería de Autor", d: "Creaciones de la casa con frutas de temporada.", p: 125, c: "Postres y Coctelería", img: coctel },
];
const nav = [["Inicio", "inicio"], ["Nosotros", "nosotros"], ["Menú", "menu"], ["Reservar", "reservar"], ["Contacto", "contacto"]];
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Av. Pedro García Salcedo 279, Residencial Del Parque, 45430 Zapotlanejo, Jalisco");

function Index() {
  const [cat, setCat] = useState<(typeof categorias)[number]>("Todos");
  const [abierto, setAbierto] = useState(false);
  const lista = cat === "Todos" ? platillos : platillos.filter((x) => x.c === cat);

  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 bg-wood/95 text-wood-foreground backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#inicio" className="font-display text-2xl font-bold">Pachinos <span className="text-accent">·</span></a>
          <nav className="hidden gap-8 md:flex">{nav.map(([l, id]) => <a key={id} href={`#${id}`} className="text-sm font-bold uppercase tracking-widest hover:text-accent">{l}</a>)}</nav>
          <button className="md:hidden" aria-label="Menú" onClick={() => setAbierto(!abierto)}>{abierto ? <X /> : <MenuIcon />}</button>
        </div>
        {abierto && <nav className="flex flex-col gap-4 px-6 pb-6 md:hidden">{nav.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setAbierto(false)} className="font-bold uppercase tracking-widest">{l}</a>)}</nav>}
      </header>

      <section id="inicio" className="relative flex min-h-screen items-center justify-center overflow-hidden text-center text-wood-foreground">
        <img src={hero} alt="Interior de Pachinos Restaurante" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative px-6 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <p className="text-sm font-bold uppercase tracking-[0.4em] text-accent">Zapotlanejo, Jalisco</p>
          <h1 className="mt-4 text-6xl font-bold leading-none sm:text-8xl">Pachinos Restaurante</h1>
          <p className="mx-auto mt-6 max-w-xl text-xl">Tradición y sabor familiar en Zapotlanejo desde 1996</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#menu" className="rounded-md bg-accent px-8 py-3 font-bold text-accent-foreground transition hover:opacity-90">Ver Menú</a>
            <a href="#reservar" className="rounded-md border-2 border-accent px-8 py-3 font-bold text-wood-foreground transition hover:bg-accent hover:text-accent-foreground">Reservar Mesa</a>
          </div>
        </div>
      </section>

      <section id="nosotros" className="py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <img src={interior} alt="Comedor con acabados en madera" loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover shadow-warm" />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Sobre nosotros</p>
            <h2 className="mt-2 text-5xl font-semibold">Una mesa familiar desde 1996</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Pachinos Restaurante abrió sus puertas el <strong className="text-foreground">20 de septiembre de 1996</strong> en Zapotlanejo, Jalisco,
              con un sueño sencillo: reunir a las familias alrededor de buena comida. Casi tres décadas después, seguimos recibiendo a nuestros
              comensales en un ambiente cálido con acabados en madera, donde cada visita se siente como llegar a casa.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Nuestro orgullo es un servicio atento y platillos preparados con el mismo cariño de siempre.</p>
            <div className="mt-8 flex gap-10 border-t border-border pt-6">
              <div><p className="font-display text-4xl font-bold text-primary">1996</p><p className="text-sm text-muted-foreground">Año de fundación</p></div>
              <div><p className="font-display text-4xl font-bold text-primary">30</p><p className="text-sm text-muted-foreground">Años de tradición</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="bg-wood py-24 text-wood-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-bold uppercase tracking-[0.3em] text-accent">Menú destacado</p>
          <h2 className="mt-2 text-center text-5xl font-semibold">Sabores de la casa</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {categorias.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-5 py-2 text-sm font-bold transition ${cat === c ? "border-accent bg-accent text-accent-foreground" : "border-wood-foreground/30 hover:border-accent"}`}>{c}</button>
            ))}
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((x) => (
              <article key={x.n} className="group overflow-hidden rounded-xl bg-card text-card-foreground shadow-warm animate-in fade-in zoom-in-95 duration-500">
                <div className="overflow-hidden"><img src={x.img} alt={x.n} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-2xl font-semibold leading-tight">{x.n}</h3>
                    <span className="whitespace-nowrap font-bold text-primary">${x.p} MXN</span>
                  </div>
                  <p className="mt-2 text-muted-foreground">{x.d}</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-widest text-accent-foreground/60">{x.c}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Reservas />

      <section id="contacto" className="py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Ubicación y contacto</p>
            <h2 className="mt-2 text-5xl font-semibold">Visítanos</h2>
            <ul className="mt-8 space-y-6 text-lg">
              <li className="flex gap-4"><MapPin className="mt-1 shrink-0 text-primary" />Av. Pedro García Salcedo #279, Residencial Del Parque, 45430 Zapotlanejo, Jalisco, México.</li>
              <li className="flex gap-4"><Phone className="mt-1 shrink-0 text-primary" /><a href="tel:+523737340980" className="hover:text-primary">(373) 734-0980</a></li>
              <li className="flex gap-4"><Clock className="mt-1 shrink-0 text-primary" />Lunes a Domingo hasta las 11:00 PM</li>
            </ul>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-md bg-primary px-8 py-3 font-bold text-primary-foreground transition hover:opacity-90">Abrir en Google Maps</a>
          </div>
          <iframe title="Mapa Pachinos" loading="lazy" className="min-h-80 w-full rounded-xl border border-border shadow-warm"
            src={"https://www.google.com/maps?output=embed&q=" + encodeURIComponent("Av. Pedro García Salcedo 279, Zapotlanejo, Jalisco")} />
        </div>
      </section>

      <footer className="bg-wood text-wood-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2">
          <div>
            <p className="font-display text-3xl font-bold">Pachinos Restaurante</p>
            <p className="mt-2 opacity-80">Tradición y sabor familiar desde 1996.</p>
            <p className="mt-1 opacity-80">(373) 734-0980 · Zapotlanejo, Jalisco</p>
          </div>
          <div className="flex items-center gap-6 rounded-xl border border-accent/40 p-6">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-accent/60 font-display text-lg font-bold text-accent">
              CUCEI
              <img id="logo-cucei" src="/logo-cucei.png" alt="Logo CUCEI"
              onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
              className="absolute inset-0 h-full w-full rounded-lg bg-wood-foreground object-contain p-2" />
            </div>
            <dl className="space-y-1 text-sm">
              <p className="mb-2 font-bold uppercase tracking-widest text-accent">Proyecto académico</p>
              <div><dt className="inline font-bold">Alumno: </dt><dd className="inline">Moisés Alejandro Fernández</dd></div>
              <div><dt className="inline font-bold">Materia: </dt><dd className="inline">Desarrollo de Aplicaciones Web en la Nube y Móviles</dd></div>
              <div><dt className="inline font-bold">Profesor: </dt><dd className="inline">Zeus Emanuel Gutiérrez Cobián</dd></div>
              <div><dt className="inline font-bold">Calendario: </dt><dd className="inline">2026B</dd></div>
            </dl>
          </div>
        </div>
        <p className="border-t border-wood-foreground/10 py-5 text-center text-xs opacity-60">© {new Date().getFullYear()} Pachinos Restaurante</p>
      </footer>
    </div>
  );
}
