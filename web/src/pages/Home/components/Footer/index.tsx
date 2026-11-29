export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex min-h-18.5 items-center justify-between gap-5 border-t border-border-subtle text-[11px] text-muted-secondary max-sm:flex-col max-sm:items-start max-sm:justify-center max-sm:gap-1.5 max-sm:py-5">
      <p>© {year} Home server</p>

      <p>Built to last, designed for simplicity</p>
    </footer>
  );
}
