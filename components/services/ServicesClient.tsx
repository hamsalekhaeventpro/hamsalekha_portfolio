"use client";

import Image from "next/image";
import { servicesPageList, eventsWeProduceTags, whereWeWork, microcopy } from "@/lib/content";
import { Phone, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ease, duration } from "@/lib/motion";

const EXPO = ease.expo;

function getServiceTone(index: number) {
  switch (index) {
    case 0: return "base"; // Lighting (Light)
    case 1: return "stage"; // Power (Dark)
    case 2: return "base"; // Truss (Light)
    case 3: return "stage"; // Furniture (Dark)
    case 4: return "base"; // Decor (Light)
    case 5: return "stage"; // Full Production (Dark Finale)
    default: return "base";
  }
}


function WhatsAppIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function TrussSVGDraw({ animateState }: { animateState: string }) {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-40 mix-blend-overlay"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M10 10 L90 10 L90 90 L10 90 Z M10 10 L90 90 M90 10 L10 90 M30 10 L30 90 M70 10 L70 90 M10 50 L90 50"
        fill="transparent"
        stroke="#C9A227"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        animate={animateState === "visible" ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
      />
    </motion.svg>
  );
}

function ServiceItemSection({ service, index }: { service: (typeof servicesPageList)[0]; index: number }) {
  const tone = getServiceTone(index);
  const isDark = tone === "stage";
  const imageLeft = index % 2 === 0;

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const rm = useReducedMotion();
  const animateState = rm ? "visible" : (isInView ? "visible" : "hidden");

  const renderImageMotion = () => {
    // 0: Lighting - diagonal beam sweep
    if (index === 0) {
      return (
        <div className="relative w-full h-full group bg-navy-deep overflow-hidden rounded-sm flex items-center justify-center border border-white/10">
          <motion.div data-reveal
            initial={rm ? {} : { clipPath: "inset(0 100% 0 0)" }}
            animate={animateState === "visible" ? { clipPath: "inset(0 0% 0 0)" } : {}}
            transition={{ duration: duration.hero, ease: EXPO }}
            className="w-full h-full absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={true}
            />
            {!rm && (
              <motion.div
                className="absolute inset-0 w-[150%] bg-gradient-to-r from-transparent via-gold/15 to-transparent origin-bottom-left -skew-x-12 pointer-events-none"
                initial={{ x: "-100%" }}
                animate={animateState === "visible" ? { x: "100%" } : { x: "-100%" }}
                transition={{ duration: 1.5, delay: 0.6, ease: "linear" }}
              />
            )}
          </motion.div>
        </div>
      );
    }
    
    // 1: Power - subtle energy pulse
    if (index === 1) {
      return (
        <div className="relative w-full h-full group bg-navy-deep overflow-hidden rounded-sm flex items-center justify-center border border-white/10">
          <motion.div data-reveal
            initial={rm ? {} : { opacity: 0, scale: 0.98 }}
            animate={animateState === "visible" ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: duration.hero, ease: EXPO }}
            className="w-full h-full absolute inset-0 flex items-center justify-center"
          >
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={false}
            />
            {!rm && (
              <motion.div
                className="absolute inset-0 bg-gold-light pointer-events-none mix-blend-overlay"
                initial={{ opacity: 0 }}
                animate={animateState === "visible" ? { opacity: [0, 0.25, 0] } : {}}
                transition={{ duration: 1.5, times: [0, 0.1, 1], ease: "easeOut", delay: 0.6 }}
              />
            )}
          </motion.div>
        </div>
      );
    }

    // 2: Truss - structural draw
    if (index === 2) {
      return (
        <div className="relative w-full h-full group bg-navy-deep overflow-hidden rounded-sm flex items-center justify-center border border-white/10">
          <motion.div data-reveal
            initial={rm ? {} : { clipPath: "inset(0 0 100% 0)" }}
            animate={animateState === "visible" ? { clipPath: "inset(0 0 0% 0)" } : {}}
            transition={{ duration: duration.hero, ease: EXPO }}
            className="w-full h-full absolute inset-0 flex items-center justify-center"
          >
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={false}
            />
            {!rm && <TrussSVGDraw animateState={animateState} />}
          </motion.div>
        </div>
      );
    }

    // 3, 4, 5: Editorial reveals
    const clipDirection = imageLeft ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";
    return (
      <div className="relative w-full h-full group bg-navy-deep overflow-hidden rounded-sm flex items-center justify-center border border-white/10">
        <motion.div data-reveal
          initial={rm ? {} : { clipPath: clipDirection }}
          animate={animateState === "visible" ? { clipPath: "inset(0 0 0 0)" } : {}}
          transition={{ duration: duration.hero, ease: EXPO }}
          className="w-full h-full absolute inset-0 flex items-center justify-center"
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={false}
          />
        </motion.div>
      </div>
    );
  };

  return (
    <Section 
      id={service.id} 
      tone={tone as "stage" | "base" | "panel" | "image" | "charcoal"} 
      className="relative overflow-hidden py-20 lg:py-32 scroll-mt-20"
    >
      <div className="container-site relative z-10 w-full max-w-full min-w-0" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center w-full max-w-full min-w-0">
          
          {/* Image */}
          <div className={`relative w-full max-w-full min-w-0 aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/10] max-h-[520px] ${!imageLeft ? "lg:order-last" : ""}`}>
            {renderImageMotion()}
          </div>

          {/* Content */}
          <motion.div 
            className="flex flex-col gap-5 sm:gap-6 w-full max-w-full min-w-0"
            initial="hidden"
            animate={animateState}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15, delayChildren: index === 5 ? 0.3 : 0.1 } }
            }}
          >
            <motion.div data-reveal variants={{ hidden: rm ? {} : { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EXPO } } }}>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-bold tracking-widest text-gold-dark">{service.number}</span>
                <span className="h-px w-8 bg-gold/50" />
                <span className={`font-sans text-[0.65rem] uppercase font-bold tracking-[0.2em] ${isDark ? "text-gold-light" : "text-gold-dark"}`}>
                  {service.eyebrow}
                </span>
              </div>
            </motion.div>
            
            <motion.div data-reveal variants={{ hidden: rm ? {} : { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EXPO } } }}>
              <h2 className={`font-display text-3xl sm:text-4xl md:text-5xl font-bold ${isDark ? "text-cream" : "text-navy-deep"} mb-2 break-words`}>
                {service.title}
              </h2>
              <p className={`font-display italic text-lg sm:text-xl md:text-2xl ${isDark ? "text-gold-light" : "text-gold-dark"} break-words`}>
                {service.headline}
              </p>
            </motion.div>

            <motion.div data-reveal variants={{ hidden: rm ? {} : { opacity: 0, scaleX: 0 }, visible: { opacity: 1, scaleX: 1, transition: { duration: 0.8, ease: EXPO } } }} style={{ transformOrigin: "left" }}>
              <div className="w-12 h-[1px] bg-gold/40 my-1" />
            </motion.div>

            <motion.p data-reveal 
              variants={{ hidden: rm ? {} : { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EXPO } } }}
              className={`font-sans text-base sm:text-lg leading-relaxed break-words ${isDark ? "text-cream/70" : "text-text-slate"}`}
            >
              {service.description}
            </motion.p>

            <motion.ul data-reveal 
              variants={{ hidden: rm ? {} : { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EXPO } } }}
              className="flex flex-col gap-3 mt-2 w-full max-w-full min-w-0"
            >
              {service.bullets.map((bullet: string) => (
                <li key={bullet} className={`flex items-start gap-3 font-sans text-sm ${isDark ? "text-cream/80" : "text-text-slate"} w-full max-w-full min-w-0`}>
                  <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0 mt-2" />
                  <span className="leading-relaxed min-w-0 flex-1 break-words">{bullet}</span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

        </div>
      </div>
    </Section>
  );
}

export function ServicesClient() {
  return (
    <>
      {/* 1. HERO */}
      <Section tone="stage" className="pt-36 pb-20 overflow-hidden relative">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "var(--gradient-stage-glow)" }}
        />
        <div className="container-site relative z-10 flex flex-col items-center text-center gap-6 w-full max-w-full min-w-0">
          <Reveal delay={0.1}>
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold/50" />
              <span className="font-sans text-[0.65rem] uppercase font-bold tracking-[0.2em] text-gold-light">
                What We Do
              </span>
              <span className="h-px w-8 bg-gold/50" />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-7xl text-cream leading-tight break-words">
              One team.<br />
              <span className="font-display italic text-gold-light">Every layer</span> of your event.
            </h1>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="w-12 h-[1px] bg-gold/40 mx-auto" />
          </Reveal>
          <Reveal delay={0.4}>
            <p className="font-sans text-base sm:text-lg text-cream/70 max-w-2xl mx-auto break-words">
              Book one service or all of them. Either way, it comes from our
              warehouse and is installed by our crew.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* 2. SIX SERVICES */}
      {servicesPageList.map((service, i) => (
        <ServiceItemSection key={service.id} service={service} index={i} />
      ))}

      {/* 3. EVENTS WE PRODUCE */}
      <Section tone="base" className="relative overflow-hidden py-24 lg:py-32 border-t border-navy-deep/10">
        <div className="container-site relative z-10 flex flex-col items-center text-center gap-10 w-full max-w-full min-w-0">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold-dark/40" />
              <span className="font-sans text-[0.65rem] uppercase font-bold tracking-[0.2em] text-gold-dark">
                Events We Produce
              </span>
              <span className="h-px w-8 bg-gold-dark/40" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy-deep break-words">
              From intimate pujas to city-scale festivals.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-wrap gap-2 sm:gap-3 justify-center max-w-4xl mt-2 w-full max-w-full min-w-0">
              {eventsWeProduceTags.map((tag) => (
                <span
                  key={tag}
                  className="font-sans text-xs sm:text-sm text-navy-deep bg-panel-warm border border-navy-deep/10 px-4 sm:px-6 py-2.5 sm:py-3 rounded-sm text-center max-w-full break-words"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 4. WHERE WE WORK & CONSOLIDATED CONTACT */}
      <Section tone="stage" className="relative overflow-hidden pt-24 pb-32">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{ background: "radial-gradient(circle at 50% 30%, rgba(201,162,39,0.10), transparent 70%)" }}
        />
        <div className="container-site relative z-10 flex flex-col items-center text-center gap-8 max-w-4xl mx-auto w-full max-w-full min-w-0">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold/50" />
              <span className="font-sans text-[0.65rem] uppercase font-bold tracking-[0.2em] text-gold-light">
                {whereWeWork.eyebrow}
              </span>
              <span className="h-px w-8 bg-gold/50" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-cream break-words">
              {whereWeWork.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-sans text-base sm:text-lg md:text-xl text-cream/75 leading-relaxed max-w-2xl mx-auto break-words">
              {whereWeWork.body}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Button href={whereWeWork.ctaHref} variant="primary" size="lg" className="mt-2">
              {whereWeWork.ctaLabel}
            </Button>
          </Reveal>

          {/* Consolidated Contact Information */}
          <Reveal delay={0.4}>
            <div className="w-full pt-10 mt-6 border-t border-gold/15">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left w-full max-w-full min-w-0">
                {/* Phone */}
                <a
                  href={`tel:${microcopy.phoneRaw}`}
                  className="flex items-start gap-3 p-4 rounded-sm bg-navy-mid/40 border border-gold/10 hover:border-gold/30 transition-colors group min-h-[44px] min-w-0"
                >
                  <Phone size={18} className="text-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-sans text-[0.65rem] uppercase tracking-widest text-gold-light font-bold">Call Us</span>
                    <span className="font-sans text-sm text-cream/90 group-hover:text-gold transition-colors font-medium break-words">{microcopy.phone}</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${microcopy.whatsappNumber}?text=${encodeURIComponent(microcopy.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-4 rounded-sm bg-navy-mid/40 border border-gold/10 hover:border-gold/30 transition-colors group min-h-[44px] min-w-0"
                >
                  <WhatsAppIcon size={18} className="text-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-sans text-[0.65rem] uppercase tracking-widest text-gold-light font-bold">WhatsApp</span>
                    <span className="font-sans text-sm text-cream/90 group-hover:text-gold transition-colors font-medium break-words">Chat with our team</span>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${microcopy.email}`}
                  className="flex items-start gap-3 p-4 rounded-sm bg-navy-mid/40 border border-gold/10 hover:border-gold/30 transition-colors group min-h-[44px] min-w-0"
                >
                  <Mail size={18} className="text-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-sans text-[0.65rem] uppercase tracking-widest text-gold-light font-bold">Email</span>
                    <span className="font-sans text-xs text-cream/90 group-hover:text-gold transition-colors break-all font-medium">{microcopy.email}</span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-3 p-4 rounded-sm bg-navy-mid/40 border border-gold/10 min-h-[44px] min-w-0">
                  <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-sans text-[0.65rem] uppercase tracking-widest text-gold-light font-bold">Location</span>
                    <span className="font-sans text-xs text-cream/80 leading-relaxed break-words">{microcopy.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
