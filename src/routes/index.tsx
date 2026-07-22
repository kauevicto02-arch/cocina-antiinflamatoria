import mockupAdios from "@/assets/mockup-adios-inflamacion.png";
import bonusMarmitas from "@/assets/bonus-marmitas.png";
import bonusAderezos from "@/assets/bonus-aderezos.png";
import bonusPlanificador from "@/assets/bonus-planificador.png";
import bonusSnacks from "@/assets/bonus-snacks.png";
import bonusPan from "@/assets/bonus-pan.png";
import bonusSustituciones from "@/assets/bonus-sustituciones.png";
import bonusSinLacteos from "@/assets/bonus-sin-lacteos.png";
import bonusPreparacion60 from "@/assets/bonus-preparacion-60.png";
import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-mulher.png";
import heroDishes from "@/assets/hero-dishes.jpg";
import bonusCover from "@/assets/bonus-cover.jpg";
import { PRICE, PRICE_OLD, BONUS_TOTAL, SHOW_PROOF } from "@/config/site";
import { goToCheckout } from "@/lib/pixel";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

type CtaProps = { source: string; label?: string; className?: string };
function CTA({ source, label = "QUIERO ACCEDER AHORA", className = "" }: CtaProps) {
  const handleClick = () => {
    if (source === "offer") {
      goToCheckout(source);
      return;
    }

    document.getElementById("oferta")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <button
      type="button"
      data-cta={source}
      onClick={handleClick}
      className={`btn-cta ${className}`}
    >
      {label}
      <span aria-hidden>→</span>
    </button>
  );
}

const painCards = [
  { icon: "😩", text: "Abrís la heladera y no sabés qué preparar." },
  { icon: "⏰", text: "Llegás cansada y terminás cocinando siempre lo mismo." },
  { icon: "🍕", text: "Cuando no tenés nada planeado, terminás comiendo cualquier cosa." },
  { icon: "🛒", text: "Comprás ingredientes que después no sabés cómo combinar." },
];

const categories = [
  { icon: "🥣", label: "Desayunos" },
  { icon: "🥗", label: "Almuerzos" },
  { icon: "🍲", label: "Cenas" },
  { icon: "⚡", label: "Comidas rápidas" },
  { icon: "🍓", label: "Meriendas" },
  { icon: "🍫", label: "Postres" },
  { icon: "🥤", label: "Jugos y licuados" },
  { icon: "📅", label: "Organización semanal" },
];

const timeCards = [
  {
    tag: "TENGO 10 MINUTOS",
    body: "Elegí snacks, bowls y opciones rápidas.",
  },
  {
    tag: "TENGO 20 MINUTOS",
    body: "Almuerzos rápidos, recetas con pocos ingredientes y sartén.",
  },
  {
    tag: "TENGO 30 MINUTOS",
    body: "Platos completos con pollo, pescado, vegetales y acompañamientos.",
  },
];

const mainItems = [
  { title: "Recetas rápidas y antiinflamatorias", desc: "Comidas simples y prácticas para todos los días." },
  { title: "Almuerzos antiinflamatorios", desc: "Ideas rápidas para resolver el mediodía." },
  { title: "Cenas antiinflamatorias rápidas", desc: "Cenas simples sin pasar horas en la cocina." },
  { title: "Recetas de una sola sartén", desc: "Menos pasos. Menos cosas para lavar." },
  { title: "Recetas con solo 5 ingredientes", desc: "Menos ingredientes. Menos decisiones." },
  { title: "Desayunos y meriendas", desc: "Ideas dulces y saladas para variar tu rutina." },
  { title: "Postres saludables", desc: "Alternativas dulces fáciles de preparar." },
  { title: "Jugos y licuados", desc: "Bebidas frescas y prácticas." },
];

const bonuses = [
  {
    n: "01",
    title: "Marmitas antiinflamatorias para 7 días",
    desc: "Organizá una semana completa de comidas usando bases simples y fáciles de combinar.",
    price: "$12.900 ARS",
    image: bonusMarmitas,
  },
  {
    n: "02",
    title: "Aderezos y salsas saludables",
    desc: "Dale sabores diferentes a tus comidas sin cocinar algo nuevo todos los días.",
    price: "$7.900 ARS",
    image: bonusAderezos,
  },
  {
    n: "03",
    title: "Planificador semanal de comidas",
    desc: "Organizá qué comer, qué comprar y qué preparar durante toda la semana.",
    price: "$9.900 ARS",
    image: bonusPlanificador,
  },
  {
    n: "04",
    title: "Snacks de emergencia en 5 minutos",
    desc: "Opciones rápidas para esos momentos en los que necesitás resolver algo YA.",
    price: "$6.900 ARS",
    image: bonusSnacks,
  },
  {
    n: "05",
    title: "Pan casero saludable",
    desc: "Panes fáciles de sartén y horno para preparar en casa.",
    price: "$10.900 ARS",
    image: bonusPan,
  },
  {
    n: "06",
    title: "Guía de sustituciones inteligentes",
    desc: "¿Te falta un ingrediente? Descubrí qué alternativas podés probar.",
    price: "$8.900 ARS",
    image: bonusSustituciones,
  },
  {
    n: "07",
    title: "Recetas sin lácteos y con mucho sabor",
    desc: "Recetas cremosas y sabrosas sin depender de leche, manteca, crema ni queso.",
    price: "$7.900 ARS",
    image: bonusSinLacteos,
  },
  {
    n: "08",
    title: "Preparación semanal en 60 minutos",
    desc: "Un método paso a paso para dejar bases listas y simplificar tu semana.",
    price: "$11.900 ARS",
    image: bonusPreparacion60,
  },
];

const forYou = [
  "No sabés qué cocinar durante la semana.",
  "Tenés poco tiempo.",
  "Te cansaste de comer siempre lo mismo.",
  "Querés organizar mejor tus compras.",
  "Buscás recetas fáciles de seguir.",
  "Querés tener todo organizado en un solo lugar.",
];

const faqs = [
  {
    q: "¿Necesito saber cocinar?",
    a: "No. Las recetas están pensadas para ser simples, con pasos claros y pocos ingredientes.",
  },
  {
    q: "¿Los ingredientes son fáciles de conseguir?",
    a: "Sí. Usamos ingredientes que se encuentran en cualquier supermercado o verdulería del país.",
  },
  {
    q: "¿Cómo recibo el acceso?",
    a: "Después de tu compra recibís por email el acceso a tu área de miembros con todo el contenido organizado.",
  },
  {
    q: "¿Hay opciones sin gluten?",
    a: "Sí. Vas a encontrar recetas y alternativas sin gluten dentro de la biblioteca.",
  },
  {
    q: "¿Hay opciones sin azúcar agregada?",
    a: "Sí. Muchas recetas están pensadas sin azúcar agregada o con endulzantes naturales.",
  },
  {
    q: "¿Es solamente un PDF?",
    a: "No. Accedés a una biblioteca organizada con recetarios, guías, planificadores y materiales bonus.",
  },
];

function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`px-5 py-14 md:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
}

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      {/* HERO */}
      <header className="relative overflow-hidden bg-[color:var(--olive-deep)] text-cream">
        <div className="absolute inset-0 opacity-55">
          <img
            src={heroImg}
            alt=""
            aria-hidden
           className="h-full w-full object-cover object-[70%_center] md:object-center"
            width={1600}
            height={1200}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--olive-deep)]/20 via-[color:var(--olive-deep)]/35 to-[color:var(--olive-deep)]/65" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 pt-10 pb-14 md:pt-16 md:pb-20">
          <p className="text-center text-xs uppercase tracking-[0.28em] text-[color:var(--gold)] font-semibold">
            ADIÓS A LA INFLAMACIÓN
          </p>

          <p className="mt-6 text-center text-sm md:text-base text-cream/85">
            ¿Cansada de no saber qué cocinar todos los días?
          </p>

          <h1 className="mt-3 text-center font-display text-4xl md:text-6xl leading-[1.05] text-cream">
  COMÉ RICO
  <br />
  <span className="italic text-[color:var(--gold)] font-medium">
    sin complicarte la vida
  </span>
</h1>

         <div className="mt-6 text-center">
  <div className="flex items-center justify-center gap-3">
    <span className="font-display text-6xl md:text-7xl font-bold text-[color:var(--gold)] leading-none">
      +500
    </span>

    <div className="text-left leading-tight">
      <span className="block text-lg md:text-xl font-bold text-cream">
        RECETAS
      </span>
      <span className="block text-sm md:text-base font-semibold text-cream">
        ANTIINFLAMATORIAS
      </span>
    </div>
  </div>

  <p className="mt-4 text-base md:text-lg text-cream/90 max-w-md mx-auto">
    Rápidas, simples y organizadas para cada momento del día.
  </p>
</div>

          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {[
              "🌿 Ingredientes simples",
              "⏱️ Recetas rápidas",
              "🍽️ Ideas para todo el día",
              "📅 Más organización",
            ].map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 bg-cream/10 px-3 py-1.5 text-xs md:text-sm font-medium text-cream backdrop-blur"
              >
                {c}
              </span>
            ))}
          </div>

         

          <div className="mt-8 max-w-md mx-auto">
            <CTA
  source="hero"
  label="QUIERO LAS +500 RECETAS"
  className="!bg-[color:var(--gold)] !text-[color:var(--olive-deep)] hover:!brightness-110 shadow-lg"
/>
            <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-cream/80">
              <span>🔒 Compra segura</span>
              <span>⚡ Acceso digital</span>
              <span>📱 Celular, tablet o compu</span>
            </div>
          </div>

          <div className="mt-8 mx-auto max-w-md overflow-hidden rounded-3xl shadow-2xl">
  <img
    src={mockupAdios}
    alt="Adiós a la Inflamación - Más de 500 recetas"
    className="w-full h-auto object-contain"
    loading="eager"
  />
</div>
        </div>
      </header>

      {/* PAIN */}
      <Section>
        <h2 className="font-display text-3xl md:text-4xl text-center text-[color:var(--olive-deep)]">
          ¿Te pasa esto?
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {painCards.map((c) => (
            <div
              key={c.text}
              className="rounded-2xl bg-card border border-[color:var(--border)] p-5 shadow-sm flex gap-4 items-start"
            >
              <span className="text-3xl leading-none">{c.icon}</span>
              <p className="text-base text-foreground/85">{c.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center max-w-xl mx-auto text-foreground/80">
          <strong className="text-[color:var(--olive-deep)]">El problema no es que te falten ganas.</strong>{" "}
          Te faltan ideas simples y organizadas que realmente puedas usar.
        </p>
      </Section>

      {/* PRODUCT INTRO */}
      <Section className="bg-[color:var(--beige)]/60">
        <p className="text-center text-xs uppercase tracking-[0.24em] text-[color:var(--olive)] font-semibold">
          Tu solución
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl text-center text-[color:var(--olive-deep)]">
          Todo resuelto en un solo lugar
        </h2>
        <p className="mt-4 text-center max-w-xl mx-auto text-foreground/80">
          Con <strong>ADIÓS A LA INFLAMACIÓN</strong> vas a tener recetas e ideas
          organizadas para cada momento del día.
        </p>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((c) => (
            <div
              key={c.label}
              className="rounded-2xl bg-card border border-[color:var(--border)] p-4 text-center shadow-sm"
            >
              <div className="text-3xl">{c.icon}</div>
              <div className="mt-2 text-sm font-semibold text-[color:var(--olive-deep)]">
                {c.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 max-w-md mx-auto">
          <CTA source="intro" label="QUIERO MI ACCESO" />
        </div>
      </Section>

      {/* TIME BLOCK */}
      <Section>
        <h2 className="font-display text-3xl md:text-4xl text-center text-[color:var(--olive-deep)]">
          ¿Cuánto tiempo tenés hoy?
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {timeCards.map((t, i) => (
            <div
              key={t.tag}
              className="rounded-2xl border border-[color:var(--border)] bg-card p-6 shadow-sm text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-[color:var(--olive-deep)] text-cream flex items-center justify-center font-display text-lg">
                {i === 0 ? "10'" : i === 1 ? "20'" : "30'"}
              </div>
              <div className="mt-4 text-sm font-bold tracking-wide text-[color:var(--olive-deep)]">
                {t.tag}
              </div>
              <p className="mt-2 text-foreground/80 text-sm">“{t.body}”</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center italic text-foreground/80 max-w-lg mx-auto">
          No necesitás buscar la receta perfecta.<br />
          <strong>Elegí una que funcione para hoy.</strong>
        </p>
      </Section>

      {/* MAIN PRODUCT */}
      <Section className="bg-[color:var(--beige)]/60">
        <p className="text-center text-xs uppercase tracking-[0.24em] text-[color:var(--olive)] font-semibold">
          Lo que incluye
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl text-center text-[color:var(--olive-deep)]">
          Todo lo que vas a recibir
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mainItems.map((m, i) => (
            <div
              key={m.title}
              className="rounded-2xl bg-card border border-[color:var(--border)] p-5 shadow-sm flex gap-4"
            >
              <div className="shrink-0 w-10 h-10 rounded-full bg-[color:var(--olive-deep)]/10 text-[color:var(--olive-deep)] font-display font-semibold flex items-center justify-center">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="font-semibold text-[color:var(--olive-deep)] leading-snug">
                  {m.title}
                </h3>
                <p className="mt-1 text-sm text-foreground/75">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* OFFER */}
      <section id="oferta">
        <div className="mx-auto max-w-2xl rounded-3xl bg-[color:var(--olive-deep)] text-cream p-6 md:p-10 shadow-2xl">
          <p className="text-center text-xs uppercase tracking-[0.28em] text-[color:var(--gold)] font-semibold">
            Tu acceso completo
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl text-center">
            Biblioteca + organización + materiales exclusivos
          </h2>

          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {[
              "Recetas rápidas",
              "Almuerzos",
              "Cenas",
              "Desayunos",
              "Meriendas",
              "Snacks",
              "Postres",
              "Bebidas",
              "Planificación semanal",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-cream/90">
                <span className="mt-0.5 text-[color:var(--gold)]">✓</span>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl bg-cream/5 border border-cream/15 p-5 text-center">
            <div className="text-xs uppercase tracking-widest text-cream/70">Antes</div>
            <div className="mt-1 text-lg line-through text-cream/60">{PRICE_OLD}</div>
            <div className="mt-4 text-xs uppercase tracking-widest text-[color:var(--gold)] font-semibold">
              Hoy
            </div>
            <div className="mt-1 font-display text-5xl md:text-6xl text-cream">{PRICE}</div>
            <p className="mt-2 text-xs text-cream/70">Pago único · acceso inmediato</p>
          </div>

          <div className="mt-6">
            <CTA
  source="offer"
  className="!bg-[color:var(--gold)] !text-[color:var(--olive-deep)] hover:!brightness-110 shadow-lg"
/>
            <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-cream/80">
              <span>🔒 Pago seguro</span>
              <span>⚡ Acceso inmediato</span>
            </div>
          </div>
        </div>
      </section>

      {/* BONUSES */}
      <Section className="bg-[color:var(--beige)]/60">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[color:var(--olive-deep)] text-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
            🎁 Bonos incluidos
          </div>
          <h2 className="mt-4 font-display text-3xl md:text-4xl text-[color:var(--olive-deep)]">
            Todo esto también te lo llevás gratis
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-foreground/75">
            Con tu acceso desbloqueás todos estos materiales sin costo adicional.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 md:gap-5">
          {bonuses.map((b) => (
            <article
              key={b.n}
              className="rounded-2xl bg-card border border-[color:var(--border)] p-3 md:p-5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)] flex flex-col"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[color:var(--beige)]">
                <img
                 src={b.image}
                  alt=""
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[10px] md:text-xs font-bold text-[color:var(--olive)] tracking-widest">
                  BONUS {b.n}
                </span>
                <span className="text-base md:text-lg">🎁</span>
              </div>
              <h3 className="mt-1 font-semibold text-[color:var(--olive-deep)] text-sm md:text-base leading-tight">
                {b.title}
              </h3>
              <p className="mt-1 hidden md:block text-xs md:text-sm text-foreground/70 leading-snug">
                {b.desc}
              </p>
              <div className="mt-auto pt-3">
                <div className="text-xs text-foreground/50 line-through">{b.price}</div>
                <div className="text-sm md:text-base font-extrabold text-[color:var(--success)]">
                  HOY GRATIS
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 mx-auto max-w-md rounded-2xl border-2 border-dashed border-[color:var(--olive)]/40 bg-card p-6 text-center">
          <div className="text-xs uppercase tracking-widest text-foreground/60">
            Valor total de los bonos
          </div>
          <div className="mt-1 text-2xl line-through text-foreground/50">{BONUS_TOTAL}</div>
          <div className="mt-2 text-xs uppercase tracking-widest text-[color:var(--success)] font-bold">
            Hoy
          </div>
          <div className="mt-1 font-display text-4xl text-[color:var(--olive-deep)]">
            GRATIS 🎁
          </div>
        </div>

        <div className="mt-8 max-w-md mx-auto">
          <CTA source="bonus" label="QUIERO TODOS LOS BONOS" />
        </div>
      </Section>

      {/* FOR YOU */}
      <Section>
        <h2 className="font-display text-3xl md:text-4xl text-center text-[color:var(--olive-deep)]">
          Esto es para vos si…
        </h2>
        <ul className="mt-8 mx-auto max-w-xl grid gap-3">
          {forYou.map((t) => (
            <li
              key={t}
              className="flex items-start gap-3 rounded-xl bg-card border border-[color:var(--border)] px-4 py-3 shadow-sm"
            >
              <span className="mt-0.5 w-6 h-6 rounded-full bg-[color:var(--olive-deep)] text-cream flex items-center justify-center text-xs font-bold">
                ✓
              </span>
              <span className="text-foreground/85">{t}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* HOW IT WORKS */}
      <Section className="bg-[color:var(--beige)]/60">
        <h2 className="font-display text-3xl md:text-4xl text-center text-[color:var(--olive-deep)]">
          ¿Cómo recibís todo?
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { n: "1", t: "Realizás tu compra" },
            { n: "2", t: "Recibís tu acceso" },
            { n: "3", t: "Elegís qué querés cocinar" },
          ].map((s) => (
            <div
              key={s.n}
              className="rounded-2xl bg-card border border-[color:var(--border)] p-6 text-center shadow-sm"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-[color:var(--olive-deep)] text-cream flex items-center justify-center font-display text-xl">
                {s.n}
              </div>
              <div className="mt-3 font-semibold text-[color:var(--olive-deep)] uppercase tracking-wide text-sm">
                {s.t}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-foreground/75 max-w-md mx-auto">
          Todo el contenido queda organizado dentro de tu área de miembros.
        </p>
      </Section>

      {/* GUARANTEE */}
      <Section>
        <div className="mx-auto max-w-xl rounded-3xl bg-card border border-[color:var(--border)] p-6 md:p-8 shadow-sm text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-[color:var(--olive-deep)]/10 text-[color:var(--olive-deep)] flex items-center justify-center text-3xl">
            🛡️
          </div>
          <div className="mt-3 text-xs uppercase tracking-[0.28em] text-[color:var(--olive)] font-semibold">
            Garantía 30 días
          </div>
          <h2 className="mt-2 font-display text-2xl md:text-3xl text-[color:var(--olive-deep)]">
            Comprá con tranquilidad
          </h2>
          <p className="mt-3 text-foreground/80">
            Si no quedás conforme, te devolvemos el 100% del dinero. Sin preguntas, sin vueltas.
          </p>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-[color:var(--beige)]/60">
        <h2 className="font-display text-3xl md:text-4xl text-center text-[color:var(--olive-deep)]">
          Preguntas frecuentes
        </h2>
        <div className="mt-8 mx-auto max-w-2xl divide-y divide-[color:var(--border)] rounded-2xl bg-card border border-[color:var(--border)] shadow-sm">
          {faqs.map((f, i) => {
            const open = openFaq === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="w-full text-left flex items-center justify-between gap-4 p-5"
                  aria-expanded={open}
                >
                  <span className="font-semibold text-[color:var(--olive-deep)]">{f.q}</span>
                  <span
                    className={`shrink-0 w-6 h-6 rounded-full bg-[color:var(--olive-deep)]/10 text-[color:var(--olive-deep)] flex items-center justify-center transition-transform ${
                      open ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                {open && (
                  <div className="px-5 pb-5 -mt-2 text-foreground/80 text-sm leading-relaxed">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* SOCIAL PROOF PLACEHOLDER (hidden until enabled) */}
      {SHOW_PROOF && (
        <Section>
          <div className="rounded-2xl border border-dashed border-[color:var(--olive)]/40 p-6 text-center text-foreground/60">
            Espacio reservado para pruebas reales (testimonios, reseñas, etc.).
          </div>
        </Section>
      )}

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[color:var(--olive-deep)] text-cream px-5 py-16 md:py-24">
        <div className="absolute inset-0 opacity-65">
          <img
            src={heroDishes}
            alt=""
            aria-hidden
            loading="lazy"
            width={1600}
            height={1200}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--olive-deep)]/25 via-[color:var(--olive-deep)]/40 to-[color:var(--olive-deep)]/70" />
        </div>
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl md:text-5xl leading-tight">
            Dejá de perder tiempo pensando qué cocinar
          </h2>
          <p className="mt-4 text-cream/85 max-w-xl mx-auto">
            Tené recetas, ideas y planificación listas cada vez que las necesites.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto text-sm">
            {["Cociná más simple.", "Organizate mejor.", "Más ideas para toda la semana."].map(
              (t) => (
                <div
                  key={t}
                  className="rounded-xl border border-cream/20 bg-cream/5 px-4 py-3 backdrop-blur"
                >
                  {t}
                </div>
              ),
            )}
          </div>

          <div className="mt-8 max-w-md mx-auto">
            <CTA
  source="final"
  label="QUIERO MI ACCESO AHORA"
  className="!bg-[color:var(--gold)] !text-[color:var(--olive-deep)] hover:!brightness-110 shadow-lg"
/>
            <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-cream/80">
              <span>🔒 Compra segura</span>
              <span>⚡ Acceso digital</span>
              <span>📱 Cualquier dispositivo</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[color:var(--olive-deep)] text-cream/70 px-5 py-8 text-center text-xs border-t border-cream/10">
        © {new Date().getFullYear()} ADIÓS A LA INFLAMACIÓN. Todos los derechos
        reservados.
        <p className="mt-2 max-w-xl mx-auto text-cream/50">
          Este material tiene fines informativos y no reemplaza el asesoramiento de un
          profesional de la salud.
        </p>
      </footer>
    </main>
  );
}
