import { faServer } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-border">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-primary text-3xl text-background">
          <FontAwesomeIcon icon={faServer} />
        </span>

        <span className="text-xl font-bold text-foreground">
          Home server{" "}
          <span className="text-base font-medium text-muted-secondary max-sm:hidden">
            / One place, all apps
          </span>
        </span>
      </div>

      <a
        href="https://github.com/Rizquez/home-server"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ver repositorio en GitHub"
        title="GitHub"
        className="text-2xl text-muted transition-colors hover:text-primary"
      >
        <FontAwesomeIcon icon={faGithub} />
      </a>
    </header>
  );
}
