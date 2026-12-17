import { site } from "@/content/site";

export default function Footer() {
  const f = site.footer;
  return (
    <footer className="bg-[#0d1510] py-7 text-sm text-[#cad5cd]">
      <div className="mx-auto flex w-[min(1120px,92%)] flex-wrap justify-between gap-4">
        <span>
          © {new Date().getFullYear()} {f.copyright}
        </span>
        <span>{f.tagline}</span>
        <span>{f.location}</span>
      </div>
    </footer>
  );
}
