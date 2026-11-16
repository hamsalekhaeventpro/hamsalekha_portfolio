import { Metadata } from "next";
import { contactHero, contactDetails, faqs, careersSection, portfolioCTA } from "@/lib/content";
import { Section } from "@/components/layout/Section";
import { Phone, MapPin, Mail } from "lucide-react";
import { FaqAccordion } from "@/components/contact/FaqAccordion";
import { getPageMetadata } from "@/lib/metadata";
import { Button } from "@/components/ui/Button";
import {
  WHATSAPP_CONTACT_URL,
  WHATSAPP_EVENT_PLANNING_URL,
  CALL_TEL_URL,
  CALL_PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from "@/lib/whatsapp";

export const metadata: Metadata = getPageMetadata("contact", "/contact");

function InstagramIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="4" ry="4" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* 1. DARK CINEMATIC HERO (Server-Rendered H1) */}
      <Section tone="stage" className="relative min-h-[500px] md:min-h-[560px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,39,0.1),transparent_50%)]" />
        <div className="container-site relative z-10 w-full max-w-full min-w-0 pt-20">
          <div className="max-w-2xl flex flex-col gap-6 w-full max-w-full min-w-0">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold-dark/40" />
              <span className="font-sans text-[0.65rem] uppercase font-bold tracking-[0.25em] text-gold-dark">
                {contactHero.eyebrow}
              </span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-7xl text-cream leading-[1.05] break-words">
              Let&apos;s create<br />
              extraordinary.
            </h1>
            <p className="font-sans text-base sm:text-lg md:text-xl text-cream/70 leading-relaxed max-w-lg mt-2 break-words">
              {contactHero.subline}
            </p>
          </div>
        </div>
      </Section>

      {/* 2. WARM IVORY CONTACT OPTIONS (Direct WhatsApp & Call) */}
      <Section tone="base" className="py-20 lg:py-28 overflow-hidden">
        <div className="container-site grid lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 w-full max-w-full min-w-0">
          
          {/* LEFT: Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-10 w-full max-w-full min-w-0">
            <div className="flex flex-col gap-6 w-full max-w-full min-w-0">
              <div className="flex items-center gap-4">
                <span className="h-px w-8 bg-gold-dark/40" />
                <span className="font-sans text-[0.65rem] uppercase font-bold tracking-[0.25em] text-gold-dark">
                  CONTACT DETAILS
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy-deep break-words">
                Tell us about<br />
                your event.
              </h2>
              <div className="w-12 h-[1px] bg-gold-dark/40" />
            </div>

            <div className="flex flex-col gap-7 mt-2 w-full max-w-full min-w-0">
              {/* Location */}
              <div className="flex items-start gap-4 min-w-0">
                <MapPin size={20} className="text-gold-dark shrink-0 mt-1" />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-sans text-xs uppercase tracking-widest text-text-slate font-bold">Warehouse</span>
                  <span className="font-sans text-base sm:text-lg text-navy-deep leading-relaxed break-words">{contactDetails.location}</span>
                  <span className="font-sans text-xs sm:text-sm text-text-slate break-words">{contactDetails.locationNote}</span>
                </div>
              </div>
              
              {/* Phone */}
              <a href={`tel:${contactDetails.phoneRaw}`} className="flex items-start gap-4 group min-w-0">
                <Phone size={20} className="text-gold-dark shrink-0 mt-1 transition-transform group-hover:scale-110 duration-300" />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-sans text-xs uppercase tracking-widest text-text-slate font-bold">Call or WhatsApp</span>
                  <span className="font-display text-xl sm:text-2xl text-navy-deep group-hover:text-gold-dark transition-colors break-words">{contactDetails.phone}</span>
                </div>
              </a>

              {/* Email */}
              <a href={`mailto:${contactDetails.email}`} className="flex items-start gap-4 group min-w-0">
                <Mail size={20} className="text-gold-dark shrink-0 mt-1 transition-transform group-hover:scale-110 duration-300" />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-sans text-xs uppercase tracking-widest text-text-slate font-bold">Email</span>
                  <span className="font-sans text-sm sm:text-base text-navy-deep group-hover:text-gold-dark transition-colors break-all">
                    {contactDetails.email}
                  </span>
                </div>
              </a>

              {/* Instagram */}
              <a href={contactDetails.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group min-w-0">
                <InstagramIcon size={20} className="text-gold-dark shrink-0 mt-1 transition-transform group-hover:scale-110 duration-300" />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-sans text-xs uppercase tracking-widest text-text-slate font-bold">Instagram</span>
                  <span className="font-sans text-base sm:text-lg text-navy-deep group-hover:text-gold-dark transition-colors break-words">{contactDetails.instagram}</span>
                </div>
              </a>
            </div>

            <div className="mt-2 flex flex-col gap-4 w-full max-w-full min-w-0">
              <p className="font-sans text-sm sm:text-base text-text-slate leading-relaxed border-l-2 border-gold-dark pl-4 break-words">
                {contactDetails.eventSupport}
              </p>
              <a
                href={WHATSAPP_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-sans text-sm uppercase tracking-widest font-bold text-gold-dark hover:text-navy-deep transition-colors mt-2"
              >
                Open WhatsApp
                <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Two Clear Contact Options: WhatsApp & Call */}
          <div className="lg:col-span-7 flex flex-col justify-center w-full max-w-full min-w-0">
            <div className="bg-panel-warm border border-navy-deep/10 rounded-sm p-5 sm:p-8 md:p-12 shadow-sm flex flex-col gap-6 sm:gap-8 w-full max-w-full min-w-0">
              <div className="flex flex-col gap-3 w-full max-w-full min-w-0">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-gold-dark/40" />
                  <span className="font-sans text-[0.65rem] uppercase font-bold tracking-[0.2em] text-gold-dark">
                    DIRECT COMMUNICATION
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy-deep break-words">
                  Connect with our production leads.
                </h3>
                <p className="font-sans text-sm sm:text-base text-text-slate leading-relaxed break-words">
                  We have replaced website enquiry forms with direct WhatsApp and phone access. Reach our Bengaluru production desk immediately to discuss dates, venue specifications, inventory availability, and itemised proposals.
                </p>
              </div>

              <div className="flex flex-col gap-4 w-full max-w-full min-w-0">
                {/* 1. WhatsApp Button */}
                <a
                  id="contact-page-whatsapp"
                  href={WHATSAPP_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-6 rounded-sm bg-[#25D366]/10 border border-[#25D366]/30 hover:border-[#25D366]/60 hover:bg-[#25D366]/15 transition-all duration-300 min-h-[56px] w-full max-w-full min-w-0"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className="size-11 sm:size-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                      <WhatsAppIcon size={22} className="text-white" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-sans text-[10px] sm:text-xs uppercase tracking-widest text-emerald-800 font-bold">
                        Fastest Response · WhatsApp
                      </span>
                      <span className="font-display text-lg sm:text-2xl font-bold text-navy-deep group-hover:text-emerald-800 transition-colors break-words">
                        Chat on WhatsApp
                      </span>
                      <span className="font-sans text-[11px] sm:text-xs text-text-slate mt-0.5 break-words">
                        +{WHATSAPP_NUMBER} · Pre-filled editable message
                      </span>
                    </div>
                  </div>
                  <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-800 flex items-center gap-1 sm:self-center shrink-0">
                    Start Chat <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </a>

                {/* 2. Direct Call Button */}
                <a
                  id="contact-page-call"
                  href={CALL_TEL_URL}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-6 rounded-sm bg-navy-deep text-cream border border-navy-deep hover:bg-navy-mid transition-all duration-300 min-h-[56px] w-full max-w-full min-w-0"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className="size-11 sm:size-12 rounded-full bg-gold text-navy-deep flex items-center justify-center shrink-0">
                      <Phone size={20} className="text-navy-deep" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-sans text-[10px] sm:text-xs uppercase tracking-widest text-gold-light font-bold">
                        Telephone · Production Desk
                      </span>
                      <span className="font-display text-lg sm:text-2xl font-bold text-cream group-hover:text-gold-light transition-colors break-words">
                        Call {CALL_PHONE_DISPLAY}
                      </span>
                      <span className="font-sans text-[11px] sm:text-xs text-cream/70 mt-0.5 break-words">
                        Direct line to our site supervisors & warehouse
                      </span>
                    </div>
                  </div>
                  <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold-light flex items-center gap-1 sm:self-center shrink-0">
                    Call Now <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </a>
              </div>

              {/* Event Planning note */}
              <div className="p-4 rounded-sm bg-base-warm border-l-2 border-gold-dark flex flex-col gap-1 text-xs font-sans text-text-slate w-full max-w-full min-w-0">
                <span className="font-bold text-navy-deep uppercase tracking-wider text-[11px]">
                  Ready with complete event specifications?
                </span>
                <p className="break-words">
                  You can also use our structured{" "}
                  <a
                    id="contact-page-event-planning"
                    href={WHATSAPP_EVENT_PLANNING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-gold-dark hover:underline"
                  >
                    Event Planning WhatsApp Template
                  </a>{" "}
                  to pre-fill your date, venue, guest count, and required services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. DARK FAQ (Server-Rendered with id="faq") */}
      <Section tone="stage" id="faq" className="py-24 lg:py-32 relative overflow-hidden border-t border-gold/10">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,162,39,0.08),transparent_60%)]" />
        <div className="container-site relative z-10 max-w-3xl flex flex-col gap-16 mx-auto">
          <div className="flex flex-col items-center text-center gap-6">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold-dark/40" />
              <span className="font-sans text-[0.65rem] uppercase font-bold tracking-[0.25em] text-gold-dark">
                FAQ
              </span>
              <span className="h-px w-8 bg-gold-dark/40" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-cream break-words">
              Common questions.
            </h2>
          </div>
          <FaqAccordion faqs={faqs} />
        </div>
      </Section>

      {/* 4. LIGHT CAREERS (Server-Rendered with id="careers") */}
      <Section tone="base" id="careers" className="py-24 lg:py-32 overflow-hidden">
        <div className="container-site grid lg:grid-cols-2 gap-16 items-start w-full max-w-full min-w-0">
          <div className="flex flex-col gap-6 w-full max-w-full min-w-0">
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold-dark/40" />
              <span className="font-sans text-[0.65rem] uppercase font-bold tracking-[0.25em] text-gold-dark">
                {careersSection.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-deep break-words">{careersSection.headline}</h2>
            <p className="font-sans text-base sm:text-lg text-text-slate leading-relaxed max-w-md break-words">{careersSection.body}</p>
          </div>
          
          <div className="flex flex-col gap-6 lg:mt-12 w-full max-w-full min-w-0">
            <ul className="flex flex-col gap-4 w-full max-w-full min-w-0">
              {careersSection.bullets.map((b) => (
                <li key={b} className="flex items-start gap-4 font-sans text-text-slate w-full max-w-full min-w-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-dark mt-2.5 shrink-0" />
                  <span className="leading-relaxed min-w-0 flex-1 break-words">{b}</span>
                </li>
              ))}
            </ul>
            <a href={careersSection.ctaHref} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 font-sans text-sm uppercase tracking-widest font-bold text-gold-dark hover:text-navy-deep transition-colors mt-4">
              {careersSection.cta}
              <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </Section>

      {/* 5. DARK CLOSING CTA */}
      <Section tone="stage" className="py-24 relative overflow-hidden text-center border-t border-gold/10">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--gradient-stage-glow)" }} />
        <div className="container-site relative z-10 flex flex-col items-center gap-6 max-w-2xl mx-auto">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-cream">
            {portfolioCTA.headline}
          </h2>
          <div className="w-12 h-[1px] bg-gold-dark/40 mx-auto" />
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <Button href={portfolioCTA.ctaHref} variant="primary" size="lg" external>
              {portfolioCTA.ctaLabel}
            </Button>
            <Button href={portfolioCTA.instagramHref} variant="outline" size="lg" external>
              {portfolioCTA.instagramLabel}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
