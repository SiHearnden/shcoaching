import "@fontsource-variable/inter";
import "./globals.css";
import { site } from "@/content/site";

// The font is bundled with the site (no Google download), so it works offline.

export const metadata = {
  title: `${site.brand.name} ${site.brand.tagline}`,
  description:
    "Personalised online coaching for runners and triathletes. Training shaped around your goals, your experience and the life happening around them.",
  icons: { icon: site.brand.logo },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="overflow-x-clip font-sans">{children}</body>
    </html>
  );
}
