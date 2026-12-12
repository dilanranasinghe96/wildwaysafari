import { z } from "zod";

/** Today's date as YYYY-MM-DD in the visitor's own time zone. */
export const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z
    .string()
    .trim()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter an email like name@example.com."),
  country: z.string().trim().min(2, "Enter your country."),
  date: z
    .string()
    .min(1, "Pick a date.")
    .refine((v) => v >= today(), "Pick today or a later date."),
  timeSlot: z.enum(["Morning", "Afternoon"], { error: "Choose morning or afternoon." }),
  park: z.string().min(1, "Choose a park."),
  guests: z
    .number({ error: "Enter the number of guests." })
    .int("Use a whole number.")
    .min(1, "At least 1 guest.")
    .max(30, "For more than 30 guests, message us directly."),
  pickup: z.string().trim().min(2, "Enter your hotel or pickup area."),
  message: z.string().max(600, "Keep the message under 600 characters.").optional(),
});

export type BookingValues = z.infer<typeof bookingSchema>;
