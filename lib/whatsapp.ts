/**
 * Shared WhatsApp and Call integration helper
 * Generates properly URL-encoded WhatsApp deep links with pre-filled message templates.
 */

export const WHATSAPP_NUMBER = "919972544316";
export const CALL_PHONE_RAW = "+919972544316";
export const CALL_PHONE_DISPLAY = "+91 99725 44316";

/**
 * General Contact Enquiry (Section 3)
 */
export const CONTACT_MESSAGE = `Hello Hamsalekha Event Production!

I visited your website and would like to discuss an event requirement.

Please get in touch with me.

I would like to share more details about my requirement.`;

/**
 * General Event Planning Enquiry (Section 5)
 */
export const EVENT_PLANNING_MESSAGE = `Hello Hamsalekha Event Production!

I am interested in planning an event with your team.

My Details:

Name:
Company / Organisation:
Event Type:
Event Date:
Event Location:
Expected Number of Guests:
Services Required:
Estimated Budget:
Additional Requirements:

Please contact me to discuss my event requirements.`;

/**
 * Custom Brief Enquiry (Section 6)
 */
export const CUSTOM_BRIEF_MESSAGE = `Hello Hamsalekha Event Production!

I would like to share a custom event brief.

My Requirements:

Name:
Company:
Event Type:
Event Date:
Venue / Location:
Event Scale:
Theme / Concept:
Required Setup:
Special Requirements:
Budget Range:

Please review my requirements and get in touch with me.`;

/**
 * Product / Service Specific Enquiry (Section 8)
 */
export function getProductEnquiryMessage(productName: string, productCategory: string): string {
  return `Hello Hamsalekha Event Production!

I am interested in the following product:

Product Name: ${productName}
Product Category: ${productCategory}

I would like to know more about its specifications, availability and rental pricing.

Please share the details.`;
}

/**
 * Builds a properly formatted wa.me URL
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_CONTACT_URL = buildWhatsAppUrl(CONTACT_MESSAGE);
export const WHATSAPP_EVENT_PLANNING_URL = buildWhatsAppUrl(EVENT_PLANNING_MESSAGE);
export const WHATSAPP_CUSTOM_BRIEF_URL = buildWhatsAppUrl(CUSTOM_BRIEF_MESSAGE);
export const CALL_TEL_URL = `tel:${CALL_PHONE_RAW}`;

export function getWhatsAppProductUrl(productName: string, productCategory: string): string {
  return buildWhatsAppUrl(getProductEnquiryMessage(productName, productCategory));
}
