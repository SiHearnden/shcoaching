import LegalPage from "@/components/LegalPage";
import { legal } from "@/content/legal";

export const metadata = { title: "Cookie policy" };

export default function CookiesPage() {
  return <LegalPage page={legal.cookies} />;
}
