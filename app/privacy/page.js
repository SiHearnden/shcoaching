import LegalPage from "@/components/LegalPage";
import { legal } from "@/content/legal";

export const metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return <LegalPage page={legal.privacy} />;
}
