import { Link } from "react-router";
import { paths } from "@/routes/paths";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grid min-h-18.5 grid-cols-3 items-center gap-5 border-t border-border-subtle text-[11px] text-muted-secondary max-sm:grid-cols-1 max-sm:gap-2 max-sm:py-5">
      <p>© {year} Home server</p>

      <nav className="flex justify-center gap-4 max-sm:justify-start">
        <Link
          to={paths.privacy.href}
          className="transition-colors hover:text-primary"
        >
          {paths.privacy.label}
        </Link>
      </nav>

      <p className="text-right max-sm:text-left">
        Built to last, designed for simplicity
      </p>
    </footer>
  );
}
