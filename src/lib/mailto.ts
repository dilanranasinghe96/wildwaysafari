import { site } from "@/data/site";
import { bookingText, type BookingDetails } from "@/lib/whatsapp";

export function mailtoUrl(subject: string, body = "") {
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    body.replace(/\n/g, "\r\n"),
  )}`;
  return `mailto:${site.contact.email}?${query}`;
}

export function bookingMailto(d: BookingDetails) {
  return mailtoUrl(`Safari booking: ${d.park}, ${d.date}`, bookingText(d));
}
