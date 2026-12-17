import { site } from "@/content/site";

export default function Footer() {
  const f = site.footer;
  return (
    <footer className="bg-[#0d1510] py-7 text-sm text-[#cad5cd]">
      <div className="mx-auto flex w-[min(1440px,94%)] flex-wrap justify-between gap-4">
        <span>
          © {new Date().getFullYear()} {f.copyright}
        </span>
        <span>{f.tagline}</span>
        <span>{f.location}</span>
        <nav aria-label="Policies" className="flex gap-4">
          {f.links.map((l) => (
            <a key={l.href} href={l.href} className="no-underline hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
