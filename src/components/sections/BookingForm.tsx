"use client";

import { SectionBackground } from "@/components/ui/SectionBackground";
import { useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MessageCircle } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";
import { parks } from "@/data/parks";
import { trackCta } from "@/lib/analytics";
import { bookingSchema, today, type BookingValues } from "@/lib/booking";
import { bookingMailto } from "@/lib/mailto";
import { bookingText, whatsappUrl } from "@/lib/whatsapp";

const fieldClass =
  "mt-1.5 min-h-12 w-full rounded-xl border border-canopy/45 bg-white px-4 text-base text-canopy aria-invalid:border-2 aria-invalid:border-clay-deep";

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-clay-deep">
          {error}
        </p>
      )}
    </div>
  );
}

const noop = () => () => {};

export function BookingForm({ defaultPark = "" }: { defaultPark?: string }) {
  // Buttons stay disabled until the form is interactive.
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const [sent, setSent] = useState<{ channel: string; url: string } | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { park: defaultPark, guests: 2, message: "" },
  });

  const sendWhatsApp = (data: BookingValues) => {
    const url = whatsappUrl(bookingText(data));
    trackCta("whatsapp", "booking-form");
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.assign(url);
    setSent({ channel: "WhatsApp", url });
  };

  const sendEmail = (data: BookingValues) => {
    const url = bookingMailto(data);
    trackCta("email", "booking-form");
    window.location.assign(url);
    setSent({ channel: "your email app", url });
  };

  const a11y = (name: keyof BookingValues) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <section id="book" className="relative isolate py-16 sm:py-24">
      <SectionBackground name="night" tone="dark" />
      <Container className="grid gap-10 lg:grid-cols-[2fr_3fr]">
        <div>
          <SectionHeading
            dark
            title="Plan your safari"
            intro="Fill this in and send it to us by WhatsApp or email. Nothing is booked or charged until we reply and you agree."
          />
        </div>
        <form
          noValidate
          onSubmit={handleSubmit(sendWhatsApp)}
          className="grid gap-5 rounded-2xl bg-straw-light/95 p-5 text-canopy shadow-2xl sm:grid-cols-2 sm:p-8"
        >
          <Field id="name" label="Name" error={errors.name?.message}>
            <input className={fieldClass} autoComplete="name" {...register("name")} {...a11y("name")} />
          </Field>
          <Field id="email" label="Email" error={errors.email?.message}>
            <input className={fieldClass} type="email" autoComplete="email" {...register("email")} {...a11y("email")} />
          </Field>
          <Field id="country" label="Country" error={errors.country?.message}>
            <input className={fieldClass} autoComplete="country-name" {...register("country")} {...a11y("country")} />
          </Field>
          <Field id="guests" label="Guests" error={errors.guests?.message}>
            <input className={fieldClass} type="number" inputMode="numeric" min={1} max={30} {...register("guests", { valueAsNumber: true })} {...a11y("guests")} />
          </Field>
          <Field id="date" label="Date" error={errors.date?.message}>
            <input
              className={fieldClass}
              type="date"
              onFocus={(e) => (e.currentTarget.min = today())}
              {...register("date")}
              {...a11y("date")}
            />
          </Field>
          <Field id="timeSlot" label="Time slot" error={errors.timeSlot?.message}>
            <select className={fieldClass} defaultValue="" {...register("timeSlot")} {...a11y("timeSlot")}>
              <option value="" disabled>
                Choose a time
              </option>
              <option>Morning</option>
              <option>Afternoon</option>
            </select>
          </Field>
          <Field id="park" label="Park" error={errors.park?.message}>
            <select className={fieldClass} {...register("park")} {...a11y("park")}>
              <option value="" disabled>
                Choose a park
              </option>
              {parks.map((p) => (
                <option key={p.id}>{p.name}</option>
              ))}
              <option>Not sure, please advise</option>
            </select>
          </Field>
          <Field id="pickup" label="Hotel or pickup area" error={errors.pickup?.message}>
            <input className={fieldClass} {...register("pickup")} {...a11y("pickup")} />
          </Field>
          <Field id="message" label="Message (optional)" error={errors.message?.message} className="sm:col-span-2">
            <textarea className={`${fieldClass} py-3`} rows={4} {...register("message")} {...a11y("message")} />
          </Field>
          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
            <button type="submit" disabled={!ready} className={buttonClass("primary", "flex-1")}>
              <MessageCircle aria-hidden className="size-5" /> Book on WhatsApp
            </button>
            <button
              type="button"
              disabled={!ready}
              onClick={handleSubmit(sendEmail)}
              className={buttonClass("outlineDark", "flex-1")}
            >
              <Mail aria-hidden className="size-5" /> Send by Email
            </button>
          </div>
          <p role="status" className="text-sm font-semibold sm:col-span-2">
            {sent && (
              <>
                Your message is ready in {sent.channel}. Press send there to reach us.{" "}
                <a href={sent.url} target="_blank" rel="noopener noreferrer" className="underline">
                  Open it again
                </a>
              </>
            )}
          </p>
          <noscript>
            <p className="sm:col-span-2">Please enable JavaScript, or message us using the contact details below.</p>
          </noscript>
        </form>
      </Container>
    </section>
  );
}
