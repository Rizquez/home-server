import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import type { CardProps } from "./interfaces";

export default function Cards({ app }: CardProps) {
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-border-hover focus-visible:outline-2 focus-visible:outline-primary"
    >
      <div
        className={`relative flex h-52 items-center justify-center ${app.background}`}
      >
        <span className="absolute top-5 left-5 rounded-full border border-background/20 bg-foreground/30 px-3 py-1.5 text-xs font-medium text-background">
          {app.category}
        </span>

        <div className="flex size-32 rotate-[-8deg] items-center justify-center rounded-3xl border-8 border-background bg-foreground shadow-lg transition-transform group-hover:rotate-0">
          <FontAwesomeIcon
            icon={app.image}
            className="text-6xl text-background"
          />
        </div>
      </div>

      <div className="p-7 max-sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-tight text-foreground">
            {app.name}
          </h3>

          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border-hover text-muted transition-colors group-hover:bg-primary group-hover:text-background">
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
          </span>
        </div>

        <p className="mt-3 text-sm text-muted">{app.description}</p>

        <div className="mt-7 flex items-center gap-2 text-xs text-muted-secondary">
          <FontAwesomeIcon icon={app.icon} className="text-success" />
          <span>{app.access}</span>
        </div>
      </div>
    </a>
  );
}
