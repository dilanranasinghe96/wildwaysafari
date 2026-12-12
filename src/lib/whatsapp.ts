import { site } from "@/data/site";

export interface BookingDetails {
  name: string;
  email: string;
  country: string;
  date: string;
  timeSlot: string;
  park: string;
  guests: number;
  pickup: string;
  message?: string;
}

export function whatsappUrl(text: string) {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Prefilled enquiry that names the page, section or park the visitor came from. */
export function enquiryText(topic?: string) {
  const about = topic ? ` I'm interested in: ${topic}.` : "";
  return `Hello ${site.name}!${about}\nMy travel date: \nNumber of guests: \nHotel area: `;
}

export function bookingText(d: BookingDetails) {
  return [
    `Hello ${site.name}, I'd like to book a safari.`,
    "",
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Country: ${d.country}`,
    `Date: ${d.date}`,
    `Time: ${d.timeSlot}`,
    `Park: ${d.park}`,
    `Guests: ${d.guests}`,
    `Hotel / pickup: ${d.pickup}`,
    d.message ? `Message: ${d.message}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");
}
