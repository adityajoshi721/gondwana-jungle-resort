// Contact details and shared links for the homepage. The static pages in
// public/ and the structured data in index.html repeat them, so change both.
export const phone = "+91 99211 50541";
export const phoneHref = "tel:+919921150541";
export const email = "frontoffice@gondwanajungleresorts.com";
export const maps = "https://www.google.com/maps/place/gondwana+jungle+resort/data=!4m2!3m1!1s0x3a2cb53cdc3cd7ab:0x7ed8c9357079a78c";
export const whatsappLink = (message) => `https://wa.me/919921150541?text=${encodeURIComponent(message)}`;
export const whatsapp = whatsappLink("Hello Gondwana, I'd like to enquire about a stay.");

// Names the campaign that brought the visitor, without any personal details.
export function enquirySource() {
  const campaign = (new URLSearchParams(window.location.search).get("utm_campaign") || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  return campaign ? `Website / ${campaign}` : "Website / homepage";
}
