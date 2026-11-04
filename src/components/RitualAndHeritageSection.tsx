"use client";

import {
  Sparkles,
  Droplets,
  ShieldCheck,
  Leaf,
  Star,
  Heart,
  CheckCircle2,
} from "lucide-react";
import {
  BRAND_INFO,
  RITUAL_STEPS,
  COMMUNITY_REVIEWS,
} from "@/data/catalogLines";

export function RitualAndHeritageSection() {
  const pillarIcons = [
    <Droplets key="drop" className="w-5 h-5 text-[#F2B84B]" />,
    <ShieldCheck key="shield" className="w-5 h-5 text-[#F2B84B]" />,
    <Leaf key="leaf" className="w-5 h-5 text-[#F2B84B]" />,
  ];

  return (
    <>
      {/* 1. CEREMONIA-STYLE 4-STEP RITUAL & COLD-PRESSED INGREDIENTS */}
      <section
        id="el-ritual"
        aria-label="El Ritual Capilar en 4 Pasos"
        className="py-16 sm:py-24 bg-[#FBF7F2]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 5 Cols: Editorial Flatlay of Ingredients */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#E5D5C3] shadow-[0_20px_50px_-15px_rgba(30,20,14,0.16)] bg-[#F3EAE0] aspect-square">
                <img
                  src={BRAND_INFO.ritualIngredientsImage}
                  alt="Ingredientes Botánicos Prensados en Frío — Coco Virgen, Almendra Dulce, Romero y Argán"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 inset-x-4 rounded-2xl bg-[#1E140E]/90 backdrop-blur-md p-4 text-[#FBF7F2] border border-white/10">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F2B84B] font-bold">
                    Pureza Botánica Sin Químicos Agresivos
                  </span>
                  <p className="font-serif text-lg sm:text-xl font-medium mt-0.5">
                    «Tratamos el cuero cabelludo y la hebra con la misma nobleza
                    con la que cuidas tu piel.»
                  </p>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: 4-Step Ritual Architecture */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B83B24] font-bold">
                <Sparkles className="w-4 h-4" />
                Método de Transformación Capilar
              </span>

              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#1E140E] leading-tight">
                El Ritual Completo en{" "}
                <span className="italic font-normal text-[#B83B24]">
                  4 Pasos Sinérgicos
                </span>
              </h2>

              <p className="mt-3 text-sm sm:text-base text-[#5A4232] leading-relaxed">
                Cada Kit de <strong>Delicia E Coco</strong> (en formato de{" "}
                <strong>500ML a $30</strong> o{" "}
                <strong>900ML Familiar a $40</strong>) incluye los 4 pilares
                formulados para actuar en armonía desde el folículo hasta las
                puntas:
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {RITUAL_STEPS.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="rounded-3xl bg-white border border-[#E5D5C3] p-5 shadow-sm hover:border-[#B83B24] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-3xl font-bold text-[#B83B24]">
                        {step.stepNumber}
                      </span>
                      <span className="rounded-full bg-[#F3EAE0] px-3 py-1 text-[10.5px] font-bold text-[#5A4232]">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-bold text-[#1E140E]">
                      {step.title}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#85654E] mt-0.5">
                      {step.subtitle}
                    </p>
                    <p className="mt-2 text-xs text-[#5A4232] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND HERITAGE & HIGH-RESOLUTION CLIENT LOGO MANIFESTO ("SÉ TÚ MISMO • EF. 5:29") */}
      <section
        id="nuestra-historia"
        aria-label="Nuestra Historia y Sello Oficial Delicia E Coco"
        className="py-16 sm:py-24 bg-[#1B1C20] text-[#FBF7F2] relative overflow-hidden"
      >
        {/* Warm Radial Sun Glow Behind Client Logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[550px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(242,184,75,0.6) 0%, rgba(184,59,36,0.2) 55%, transparent 75%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 5 Cols: Client's Official Restored 2048x2048px Logo */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[380px] aspect-square rounded-3xl bg-[#1B1C20] border border-[#F2B84B]/35 shadow-[0_25px_70px_rgba(0,0,0,0.75)] p-4 flex items-center justify-center">
                <img
                  src={BRAND_INFO.logoHdUrl}
                  alt="Logo Oficial en Alta Definición — Delicia E Coco Cosmética Natural — Sé Tú Mismo Ef. 5:29"
                  loading="lazy"
                  width={760}
                  height={760}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#F2B84B]/90 font-semibold">
                <Heart className="w-3.5 h-3.5 fill-current" />
                Emblema Oficial Restaurado en Alta Definición
              </span>
            </div>

            {/* Right 7 Cols: Brand Story & Biblical Inspiration */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-[#F2B84B]/30 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#F2B84B] font-bold">
                Nuestra Identidad • {BRAND_INFO.slogan} ({BRAND_INFO.biblicalVerse})
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white leading-tight">
                {BRAND_INFO.storyTitle}
              </h2>

              <blockquote className="rounded-2xl bg-white/5 border-l-4 border-[#F2B84B] p-4 font-serif italic text-lg sm:text-xl text-[#F9D47E]">
                {BRAND_INFO.biblicalQuote}
              </blockquote>

              <p className="text-sm sm:text-base text-[#E5D5C3] leading-relaxed">
                {BRAND_INFO.storyDescription}
              </p>

              {/* 3 Pillars Grid */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {BRAND_INFO.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white/5 border border-white/10 p-4"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#F2B84B]/15 border border-[#F2B84B]/30 flex items-center justify-center mb-2.5">
                      {pillarIcons[idx % pillarIcons.length]}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#D4BEA7] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMMUNITY SOCIAL PROOF ("LA COMUNIDAD DELICIA E COCO") */}
      <section
        aria-label="Reseñas Verificadas de Clientes"
        className="py-16 sm:py-20 bg-[#F5ECE1]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#B83B24]">
              ★ 4.9 / 5.0 Calificación Promedio
            </span>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#1E140E]">
              Resultados Reales de Nuestra Comunidad
            </h2>
            <p className="mt-2 text-sm text-[#5A4232]">
              Miles de mujeres ya transformaron su textura capilar con el poder
              botánico de Delicia E Coco.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMMUNITY_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="rounded-3xl bg-white border border-[#E5D5C3] p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex text-[#C98A22]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#1E6B38]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verificada
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#1E140E] leading-relaxed italic font-serif">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F3EAE0]">
                  <p className="text-xs font-bold text-[#1E140E]">
                    {review.author}
                  </p>
                  <p className="text-[11px] text-[#5A4232]">
                    Cabello: <strong>{review.hairType}</strong>
                  </p>
                  <p className="text-[11px] font-semibold text-[#B83B24] mt-0.5">
                    Usó: {review.productUsed}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
