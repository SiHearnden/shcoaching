import LegalPage from "@/components/LegalPage";
import { legal } from "@/content/legal";

export const metadata = { title: "Terms of use" };

export default function TermsPage() {
  return <LegalPage page={legal.terms} />;
}
