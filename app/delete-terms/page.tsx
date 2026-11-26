import type { Metadata } from "next";

import {
  DELETE_TERMS_EFFECTIVE_DATE,
  DELETE_TERMS_SECTIONS,
} from "@/app/delete-terms/content";
import LegalPage from "@/app/Legal/components/LegalPage";
import { SITE_NAME } from "@/config/seo";

export const metadata: Metadata = {
  title: `Account Deletion Terms | ${SITE_NAME}`,
  description: `How to delete your ${SITE_NAME} account, what happens to any money left in it, and which records we keep after it is deleted.`,
  alternates: { canonical: "/delete-terms" },
  openGraph: {
    url: "/delete-terms",
    title: `Account Deletion Terms | ${SITE_NAME}`,
  },
};

const DeleteTermsPage = () => (
  <LegalPage
    effectiveDate={DELETE_TERMS_EFFECTIVE_DATE}
    sections={DELETE_TERMS_SECTIONS}
    title="Account Deletion Terms"
  />
);

export default DeleteTermsPage;
