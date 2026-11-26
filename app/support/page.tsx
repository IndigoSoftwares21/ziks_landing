import type { Metadata } from "next";

import Link from "next/link";

import PageShell from "@/app/Legal/components/PageShell";
import { SUPPORT_TOPICS } from "@/app/support/content";
import {
  SITE_NAME,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  SUPPORT_PHONE_DISPLAY,
} from "@/config/seo";

export const metadata: Metadata = {
  title: `Support | ${SITE_NAME}`,
  description: `Get help with your ${SITE_NAME} account: top-ups, transfers, crypto deposits, bill payments, security and account deletion.`,
  alternates: { canonical: "/support" },
  openGraph: { url: "/support", title: `Support | ${SITE_NAME}` },
};

const mailto = (subject?: string) =>
  `mailto:${SUPPORT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

const SupportPage = () => (
  <PageShell>
    <h1 className="font-display text-[clamp(3rem,9vw,6rem)] uppercase leading-[0.92] text-[#241C1E]">
      Support
    </h1>
    <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-[#4A4446] md:text-base">
      Need help with Ziks? Email or call us and a real person from our team will
      get back to you. Pick the topic below that fits, so we have what we need
      to help on the first reply.
    </p>

    <section
      aria-labelledby="contact-title"
      className="mt-12 rounded-3xl bg-ziks-primary p-6 text-white md:p-8"
    >
      <h2
        className="text-sm font-semibold uppercase tracking-[0.08em] text-ziks-pink"
        id="contact-title"
      >
        Contact us
      </h2>
      <a
        className="mt-3 block break-all text-2xl font-semibold underline-offset-4 hover:underline md:text-3xl"
        href={mailto()}
      >
        {SUPPORT_EMAIL}
      </a>
      <a
        className="mt-2 block text-2xl font-semibold underline-offset-4 hover:underline md:text-3xl"
        href={`tel:${SUPPORT_PHONE}`}
      >
        {SUPPORT_PHONE_DISPLAY}
      </a>
      <p className="mt-3 text-[15px] leading-[1.7] text-white/80">
        If you email, include the phone number registered to your account. If
        you call, use that number if you can.
      </p>
    </section>

    <aside
      aria-label="Stay safe"
      className="mt-6 rounded-3xl border border-ziks-border bg-ziks-tint p-6 text-[15px] leading-[1.7] text-[#4A4446] md:p-8"
    >
      <strong className="font-semibold text-[#241C1E]">
        We will never ask for your PIN or one-time codes.
      </strong>{" "}
      Not by email, phone, SMS or social media. Anyone who asks for them is not
      from Ziks. Only contact us through the email address and phone number on
      this page.
    </aside>

    <section aria-labelledby="topics-title" className="mt-16">
      <h2
        className="text-xl font-semibold text-[#241C1E] md:text-2xl"
        id="topics-title"
      >
        How can we help?
      </h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {SUPPORT_TOPICS.map((topic) => (
          <li
            key={topic.id}
            className="flex flex-col rounded-3xl border border-ziks-border bg-white p-6"
            id={topic.id}
          >
            <h3 className="text-lg font-semibold text-[#241C1E]">
              {topic.title}
            </h3>
            <p className="mt-2 text-[15px] leading-[1.7] text-[#4A4446]">
              {topic.description}
            </p>
            {topic.include.length > 0 && (
              <>
                <p className="mt-4 text-sm font-medium text-[#241C1E]">
                  Include in your email:
                </p>
                <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm leading-[1.6] text-[#4A4446]">
                  {topic.include.map((item) => (
                    <li key={item} className="marker:text-ziks-pink-dark">
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="mt-auto pt-5">
              {topic.link ? (
                <Link
                  className="text-sm font-medium text-ziks-primary underline underline-offset-4"
                  href={topic.link.href}
                >
                  {topic.link.label}
                </Link>
              ) : (
                <a
                  className="text-sm font-medium text-ziks-primary underline underline-offset-4"
                  href={mailto(topic.title)}
                >
                  Email us about this
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="more-title" className="mt-16">
      <h2
        className="text-xl font-semibold text-[#241C1E] md:text-2xl"
        id="more-title"
      >
        More information
      </h2>
      <ul className="mt-4 flex flex-col gap-2 text-[15px] md:text-base">
        {[
          { label: "Frequently asked questions", href: "/#faq" },
          { label: "Terms of Use", href: "/terms" },
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Account Deletion Terms", href: "/delete-terms" },
        ].map((link) => (
          <li key={link.href}>
            <Link
              className="text-ziks-primary underline underline-offset-4"
              href={link.href}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  </PageShell>
);

export default SupportPage;
