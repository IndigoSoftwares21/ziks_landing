/**
 * Account Deletion Terms: what the user agrees to when they tap "Delete
 * account" in the app (Menu → Delete account; the app links here via
 * GET /app/config → deleteTermsUrl). Also serves as the public "how to delete
 * your account" page the app stores ask for.
 *
 * Keep it true to what deletion actually does: the account is closed for good
 * (it can't be reopened), every session is signed out, notifications and
 * biometric unlock are removed, and our team pays out any balance left.
 * Retention must match the Privacy Policy.
 */

import type { LegalSection } from "@/app/Legal/components/LegalPage";

import { SUPPORT_EMAIL, SUPPORT_PHONE_DISPLAY } from "@/config/seo";

export const DELETE_TERMS_EFFECTIVE_DATE = "26 November 2026";

export const DELETE_TERMS_SECTIONS: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    blocks: [
      "These Account Deletion Terms explain how to delete your Ziks account and what happens when you do. You agree to them when you confirm deletion in the app.",
      "They form part of our Terms of Use and should be read together with our Privacy Policy. If anything here conflicts with the Terms of Use, these terms apply to the deletion of your account.",
    ],
  },
  {
    id: "how",
    title: "How to delete your account",
    blocks: [
      "In the Ziks app:",
      [
        "open the Menu tab and tap Delete account;",
        "read these terms and tap Delete account to agree to them; and",
        "confirm with your PIN.",
      ],
      "Your account is deleted straight away, and the app signs you out.",
      `If you can no longer get into the app, email ${SUPPORT_EMAIL} or call ${SUPPORT_PHONE_DISPLAY} from the phone number registered to your account and ask us to delete it. We will need to confirm that the account is yours before we delete it. Never send us your PIN or one-time codes.`,
    ],
  },
  {
    id: "before",
    title: "Before you delete",
    blocks: [
      "You will not be able to sign in once your account is deleted, so we recommend that you:",
      [
        "withdraw your naira balance to your bank account;",
        "wait for any pending transfers, top-ups, bill payments or crypto deposits to complete;",
        "save any receipts or statements you need for your own records; and",
        "tell people who pay you by your Ziktag or account number to stop.",
      ],
    ],
  },
  {
    id: "effects",
    title: "What happens when you delete",
    blocks: [
      "As soon as you confirm:",
      [
        "your account is closed and cannot be used to send, receive or spend money;",
        "you are signed out of Ziks on every device, and you can no longer sign in;",
        "Face ID or fingerprint unlock is turned off for your account; and",
        "we stop sending you notifications.",
      ],
      "Deleting your account does not cancel or reverse transactions that were already made.",
    ],
  },
  {
    id: "balance",
    title: "Money left in your account",
    blocks: [
      "If there is money left in your account when you delete it, it is still yours. Our team will contact you to pay it out to a Nigerian bank account in your own name, after confirming your identity.",
      "We may hold or delay a payout where the law, a court or a regulator requires it, or while we look into suspected fraud or a disputed transaction. Where we are allowed to, we will tell you why.",
      "Money sent to your account number or crypto deposit address after your account is deleted is still added to your balance, and we pay it out to you in the same way. Payments to your Ziktag are declined, so the money stays with the sender.",
    ],
  },
  {
    id: "data",
    title: "Your data",
    blocks: [
      "When you delete your account, we remove the details used for notifications and biometric unlock on your devices.",
      "Nigerian law requires us to keep identity and transaction records, generally for at least five years after your account is closed, to meet our anti-money laundering and record-keeping obligations. We keep these records secure, use them only for those purposes, and then delete or anonymise them.",
      "Our Privacy Policy explains what personal data we hold, how long we keep it, and your rights under the Nigeria Data Protection Act.",
    ],
  },
  {
    id: "permanent",
    title: "Deletion is permanent",
    blocks: [
      "A deleted account cannot be reopened, and its transaction history will no longer be available to you in the app. If you need a copy of your records later, contact us.",
      "Your phone number and BVN stay linked to your deleted account, so you cannot use them to open a new Ziks account. If you want to use Ziks again in future, contact us.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    blocks: [
      "We may update these terms from time to time. The version shown when you confirm deletion is the one that applies to you.",
    ],
  },
];
