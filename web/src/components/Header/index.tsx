import { faServer } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import { paths } from "@/routes/paths";

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-border">
      <Link to={paths.home.href} className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-primary text-3xl text-background">
          <FontAwesomeIcon icon={faServer} />
        </span>

        <span className="text-xl font-bold text-foreground">
          Home server{" "}
          <span className="text-base font-medium text-muted-secondary max-sm:hidden">
            / One place, all apps
          </span>
        </span>
      </Link>

      <a
        href="https://github.com/Rizquez/home-server"
        target="_blank"
        rel="noopener noreferrer"
        title="GitHub"
        className="text-2xl text-muted transition-colors hover:text-primary"
      >
        <FontAwesomeIcon icon={faGithub} />
      </a>
    </header>
  );
}
