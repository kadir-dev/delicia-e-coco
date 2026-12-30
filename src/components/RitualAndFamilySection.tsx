"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Heart, ShieldCheck } from "lucide-react";
import { APPLICATION_STEPS } from "@/data/brandData";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function RitualAndFamilySection() {
  return (
    <section
      id="ritual"
      aria-label="Ritual Diario y Cuidado Familiar"
      className="scroll-mt-24 bg-cream py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column (6 cols): 3-Step Daily Ritual */}
          <div className="lg:col-span-6">
            <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-terracotta">
              Modo de Aplicación
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-espresso leading-[1.08]">
              El Ritual Diario en{" "}
              <span className="italic font-normal text-terracotta">
                3 pasos
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-espresso-muted leading-relaxed">
              Ligero, práctico y sin complicaciones: pensado para integrarse a
              tu rutina diaria sin necesidad de enjuague.
            </p>

            <ol className="mt-8 divide-y divide-espresso/15 border-y border-espresso/15">
              {APPLICATION_STEPS.map((step, index) => (
                <motion.li
                  key={step.stepNumber}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  className="py-5 sm:py-6 flex items-start gap-5"
                >
                  <span className="font-serif text-3xl sm:text-4xl font-light text-terracotta leading-none shrink-0 w-10">
                    {step.stepNumber}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-espresso">
                        {step.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-cream-warm border border-espresso/10 px-3 py-0.5 text-[11px] font-semibold text-espresso-muted">
                        <Clock className="w-3 h-3 text-terracotta" />
                        {step.duration}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.14em] font-semibold text-espresso-light">
                      {step.subtitle}
                    </p>
                    <p className="mt-2 text-sm text-espresso-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>

            {/* Clear Usage Micro-Note */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-botanical-light border border-botanical/20 px-4 py-2 text-xs font-semibold text-botanical">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                Solo uso externo • Uso constante para mejores resultados
              </span>
            </div>
          </div>

          {/* Right Column (6 cols): Warm Family Care Editorial Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="lg:col-span-6"
          >
            <div className="rounded-[32px] bg-cream-warm border border-espresso/10 p-5 sm:p-7 shadow-[0_18px_45px_-18px_rgba(36,25,20,0.14)]">
              <div className="relative aspect-[4/4.4] w-full rounded-3xl overflow-hidden bg-cream-deep">
                <Image
                  src="/images/deliz/familia-rizos.webp"
                  alt="Niña con rizos naturales sonriendo mientras sostiene el Tónico Capilar Fortalecedor DELICIA E COCO"
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 46vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="pt-5 sm:pt-6 px-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-bold text-botanical">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  Cuidado Compartido en Casa
                </span>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-espresso leading-snug">
                  Suave con los rizos de toda la familia
                </h3>
                <p className="mt-2 text-sm text-espresso-muted leading-relaxed">
                  Nuestra fórmula botánica, libre de alcohol, sal y sulfatos
                  agresivos, respeta el equilibrio natural del cuero cabelludo.
                  Es ideal tanto para adultos que buscan frenar la caída como
                  para cuidar con delicadeza los rizos y cabellos naturales de
                  los más pequeños en casa.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
