/**
 * Support page copy. Keep it customer-facing and true to the product: no
 * response-time promises, partner names or internal processes. Each topic
 * says what to put in the email so we can help on the first reply.
 */

export type SupportTopic = {
  id: string;
  title: string;
  description: string;
  /** What to include in the email. */
  include: string[];
  link?: { label: string; href: string };
};

export const SUPPORT_TOPICS: SupportTopic[] = [
  {
    id: "security",
    title: "Lost phone or suspicious activity",
    description:
      "If your phone is lost or stolen, or you think someone else knows your PIN or has used your account, email us straight away so we can help secure it.",
    include: [
      "When you noticed the problem",
      "Any transactions you don't recognise",
    ],
  },
  {
    id: "top-up",
    title: "A top-up hasn't arrived",
    description:
      "Bank transfers to your Ziks account number or a one-time account are credited once we receive them. If it's taking longer than expected, send us the details.",
    include: [
      "The amount and the date and time you sent it",
      "The bank you sent from",
      "The transfer receipt or session ID",
    ],
  },
  {
    id: "transfer",
    title: "A bank transfer is pending or failed",
    description:
      "If a transfer fails, the amount and any fee go back to your balance automatically. If one stays pending, we'll look into it and either complete or refund it.",
    include: [
      "The amount and recipient bank",
      "The transaction reference from your receipt in the app",
    ],
  },
  {
    id: "crypto",
    title: "A crypto deposit hasn't been credited",
    description:
      "Deposits are credited once the network confirms them. If yours has confirmed but your balance hasn't changed, let us know.",
    include: [
      "The coin and the network you sent on",
      "The transaction hash (TXID)",
      "The amount sent",
    ],
  },
  {
    id: "bills",
    title: "Airtime, data, TV or electricity",
    description:
      "If a bill payment didn't go through or your meter token didn't arrive, we'll check it with you.",
    include: [
      "The phone number, smartcard or meter number",
      "The amount and the transaction reference",
    ],
  },
  {
    id: "account",
    title: "Your account and verification",
    description:
      "Questions about signing up, BVN verification, your Ziktag or the limits on your account.",
    include: ["What you were trying to do", "A screenshot of any error"],
  },
  {
    id: "delete",
    title: "Deleting your account",
    description:
      "You can delete your account from the Menu tab in the app. Read what happens to your balance and data first.",
    include: [],
    link: { label: "Account Deletion Terms", href: "/delete-terms" },
  },
];
