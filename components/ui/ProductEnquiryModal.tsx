"use client";

import { useEffect, useRef } from "react";
import {
  getWhatsAppProductUrl,
  CALL_TEL_URL,
  CALL_PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from "@/lib/whatsapp";

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function PhoneIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
    </svg>
  );
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

interface ProductEnquiryModalProps {
  productName: string;
  productCategory: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductEnquiryModal({
  productName,
  productCategory,
  isOpen,
  onClose,
}: ProductEnquiryModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Focus close button when modal opens
  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const waUrl = getWhatsAppProductUrl(productName, productCategory);
  const callUrl = CALL_TEL_URL;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-navy-deep/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-sm bg-navy-mid border border-gold/20 rounded-sm shadow-2xl p-6 sm:p-8 flex flex-col gap-6"
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-sm text-cream/50 hover:text-cream hover:bg-white/10 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold-dark min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Close enquiry options"
        >
          <XIcon size={18} />
        </button>

        {/* Header */}
        <div className="flex flex-col gap-2 pr-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-gold/50" />
            <span className="font-sans text-[0.6rem] uppercase font-bold tracking-[0.2em] text-gold-light">
              Enquire
            </span>
          </div>
          <h2
            id="enquiry-modal-title"
            className="font-display font-bold text-xl sm:text-2xl text-cream leading-tight"
          >
            {productName}
          </h2>
          <p className="font-sans text-xs text-cream/50 uppercase tracking-widest font-semibold">
            {productCategory}
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gold/15" />

        {/* Body */}
        <p className="font-sans text-sm text-cream/70 leading-relaxed">
          Reach our team directly — we typically respond within a few hours.
        </p>

        {/* Action buttons */}
        <div className="flex flex-col gap-3">
          {/* WhatsApp */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 w-full bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 hover:border-[#25D366]/60 text-[#25D366] rounded-sm px-5 py-4 font-sans font-semibold text-sm transition-colors duration-300 min-h-[52px]"
          >
            <WhatsAppIcon size={20} />
            <span className="flex flex-col items-start">
              <span className="font-bold tracking-wide">WhatsApp</span>
              <span className="text-xs text-[#25D366]/70 font-normal">
                +{WHATSAPP_NUMBER}
              </span>
            </span>
          </a>

          {/* Call */}
          <a
            href={callUrl}
            className="flex items-center gap-4 w-full bg-gold/10 hover:bg-gold/20 border border-gold/30 hover:border-gold/60 text-cream rounded-sm px-5 py-4 font-sans font-semibold text-sm transition-colors duration-300 min-h-[52px]"
          >
            <PhoneIcon size={20} />
            <span className="flex flex-col items-start">
              <span className="font-bold tracking-wide">Call Us</span>
              <span className="text-xs text-cream/60 font-normal">
                {CALL_PHONE_DISPLAY}
              </span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
