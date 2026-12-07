"use client";

import { HoverIcon } from "@/components/icons/hover-icons";
import { GsapReveal } from "@/components/motion/gsap-reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { springSoft } from "@/lib/motion";
import { Form, Formik } from "formik";
import { motion } from "framer-motion";
import { toast } from "sonner";
import * as Yup from "yup";

const CONTACT_EMAIL = "snehauppula23@gmail.com";

const contactSchema = Yup.object({
  name: Yup.string().trim().min(2, "Please use your full name").max(80).required("Name is required"),
  email: Yup.string().trim().email("Enter a valid email").required("Email is required"),
  message: Yup.string()
    .trim()
    .min(10, "A little more detail helps")
    .max(2000, "Keep it under 2000 characters")
    .required("Message is required"),
});

type ContactValues = {
  name: string;
  email: string;
  message: string;
};

function validateContact(values: ContactValues) {
  const errors: Partial<ContactValues> = {};
  try {
    contactSchema.validateSync(values, { abortEarly: false });
  } catch (error) {
    if (error instanceof Yup.ValidationError) {
      for (const issue of error.inner) {
        if (issue.path && !errors[issue.path as keyof ContactValues]) {
          errors[issue.path as keyof ContactValues] = issue.message;
        }
      }
    }
  }
  return errors;
}

function buildGmailComposeUrl(values: ContactValues): string {
  const parts = [
    `Name: ${values.name}`,
    `Contact email: ${values.email}`,
    `\nMessage:\n${values.message}`,
  ];
  const su = `Portfolio contact — ${values.name}`.slice(0, 200);
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
    su,
    body: parts.join("\n"),
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

const socials = [
  { icon: "github" as const, label: "GitHub", href: "https://github.com/snehauppula" },
  { icon: "linkedin" as const, label: "LinkedIn", href: "https://linkedin.com/in/snehauppula" },
  {
    icon: "gmail" as const,
    label: "Email",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`,
  },
];

const fieldClass =
  "h-12 rounded-2xl border-white/15 bg-white/[0.06] px-5 text-sm text-white shadow-none placeholder:text-white/35 focus-visible:border-primary/45 focus-visible:ring-primary/25 sm:h-[3.25rem]";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-shell relative flex flex-col items-center overflow-hidden bg-[#020202] pb-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.07),transparent_55%)]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[min(50vh,28rem)] w-[min(100%,56rem)] -translate-x-1/2 rounded-full bg-primary/[0.04] blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          <div className="space-y-5 lg:col-span-5 lg:space-y-6">
            <header className="space-y-3 text-center lg:text-left">
              <GsapReveal>
                <div className="inline-flex items-center justify-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-primary/85 lg:justify-start">
                  <HoverIcon name="terminal" size={16} />
                  <span className="text-white/50">&gt;_</span>
                  UPLINK_SYSTEM_v4
                </div>
              </GsapReveal>
              <GsapReveal delay={0.05}>
                <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-[2.65rem] xl:text-7xl">
                  Sync with source<span className="text-primary">.</span>
                </h2>
              </GsapReveal>
            </header>

            <p className="mx-auto max-w-md text-center text-base font-light leading-relaxed text-white/55 md:text-lg lg:mx-0 lg:max-w-none lg:text-left">
              Open to internships and collaborations in AI, software development, and data. Share a short note—I&apos;ll respond as soon as I can.
            </p>

            <Magnetic className="flex justify-center lg:justify-start">
              <a
                href="https://maps.google.com/?q=Hyderabad+India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full max-w-sm items-center justify-center gap-2.5 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3.5 font-mono text-[11px] font-medium uppercase tracking-wide text-white/80 backdrop-blur-sm transition-colors hover:border-primary/35 hover:bg-primary/[0.07] hover:text-white sm:w-auto"
              >
                <HoverIcon name="mapPin" size={16} />
                Hyderabad, India
              </a>
            </Magnetic>

            <div className="flex justify-center gap-3 pt-1 sm:gap-4 lg:justify-start">
              {socials.map((social, i) => (
                <motion.a
                  key={social.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...springSoft, delay: 0.08 + i * 0.06 }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in new tab)`}
                  className="group flex flex-col items-center gap-2 rounded-2xl"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] text-white/55 shadow-sm transition-colors group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary md:size-14">
                    <HoverIcon name={social.icon} size={20} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/35 transition-colors group-hover:text-white/60">
                    {social.label}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          <GsapReveal className="lg:col-span-7">
            <div className="rounded-[1.75rem] border border-white/[0.1] bg-[#0a0a0c]/90 p-5 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.85)] ring-1 ring-primary/[0.06] backdrop-blur-xl sm:rounded-[2rem] sm:p-8 md:p-9">
              <Formik<ContactValues>
                initialValues={{ name: "", email: "", message: "" }}
                validate={validateContact}
                validateOnBlur
                validateOnChange={false}
                onSubmit={(values, helpers) => {
                  try {
                    const url = buildGmailComposeUrl(values);
                    const popup = window.open(url, "_blank", "noopener,noreferrer");
                    if (!popup) {
                      toast.error("Popup blocked. Allow popups, then try again.");
                      return;
                    }
                    toast.success("Opening Gmail with your note.", {
                      description: `Sending to ${CONTACT_EMAIL}`,
                    });
                    helpers.resetForm();
                  } finally {
                    helpers.setSubmitting(false);
                  }
                }}
              >
                {({ errors, touched, isSubmitting, handleChange, handleBlur, values, submitCount }) => (
                  <Form className="space-y-5">
                    <FieldGroup className="gap-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field data-invalid={Boolean(errors.name && touched.name)}>
                          <FieldLabel
                            htmlFor="contact-name"
                            className="ml-0.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary"
                          >
                            Name *
                          </FieldLabel>
                          <Input
                            id="contact-name"
                            name="name"
                            autoComplete="name"
                            placeholder="Your name"
                            value={values.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.name && touched.name)}
                            className={fieldClass}
                          />
                          <FieldError>{(touched.name || submitCount > 0) && errors.name}</FieldError>
                        </Field>
                        <Field data-invalid={Boolean(errors.email && touched.email)}>
                          <FieldLabel
                            htmlFor="contact-email"
                            className="ml-0.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary"
                          >
                            Your email *
                          </FieldLabel>
                          <Input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.email && touched.email)}
                            className={fieldClass}
                          />
                          <FieldError>{(touched.email || submitCount > 0) && errors.email}</FieldError>
                        </Field>
                      </div>
                      <Field data-invalid={Boolean(errors.message && touched.message)}>
                        <FieldLabel
                          htmlFor="contact-message"
                          className="ml-0.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary"
                        >
                          Message *
                        </FieldLabel>
                        <Textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          placeholder="What would you like to collaborate on?"
                          value={values.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.message && touched.message)}
                          className="min-h-[140px] resize-y rounded-2xl border-white/15 bg-white/[0.06] px-5 py-4 text-sm leading-relaxed text-white shadow-none placeholder:text-white/35 focus-visible:border-primary/45 focus-visible:ring-primary/25 sm:rounded-3xl sm:px-6 sm:py-5"
                        />
                        <FieldError>{(touched.message || submitCount > 0) && errors.message}</FieldError>
                      </Field>
                    </FieldGroup>

                    <Magnetic className="w-full sm:w-auto">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        size="lg"
                        className="h-12 w-full rounded-2xl bg-white px-8 text-sm font-bold uppercase tracking-widest text-black hover:bg-white/95 sm:w-auto"
                      >
                        Email Sneha
                        <span className="flex size-8 items-center justify-center rounded-full bg-black/[0.06]">
                          <HoverIcon name="send" size={14} />
                        </span>
                      </Button>
                    </Magnetic>
                  </Form>
                )}
              </Formik>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 sm:text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                  Bridge ready
                </div>
                <span className="max-w-[14rem] truncate text-right text-white/25 sm:max-w-none">
                  To: {CONTACT_EMAIL}
                </span>
              </div>
            </div>
          </GsapReveal>
        </div>

        <footer className="mt-8 border-t border-white/[0.06] pt-6 md:mt-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="space-y-1 text-center md:text-left">
              <p className="text-lg font-black uppercase tracking-tight text-white">Sneha Uppula</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/30">Portfolio · 2026</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-white/40">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded underline-offset-4 transition hover:text-primary hover:underline"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
