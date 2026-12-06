import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { useHead } from "@unhead/react";
import Button from "@/components/Button";
import useRouteErrorPage from "./hooks/useRouterErrorPage";

export default function RouteError() {
  const { status, title, description, goHome } = useRouteErrorPage();

  useHead({ title });

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <section className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface">
        <header className="flex items-center justify-between border-b border-border bg-surface-secondary px-6 py-4 text-xs font-bold">
          <span className="text-muted">ERROR</span>
          <span className="text-primary">{status}</span>
        </header>

        <div className="flex flex-col items-center p-6 text-center sm:p-10">
          <div className="flex size-16 items-center justify-center rounded-xl border border-border bg-surface-secondary text-primary">
            <FontAwesomeIcon
              icon={faTriangleExclamation}
              className="text-3xl"
            />
          </div>

          <h1 className="mt-6 text-2xl font-bold text-foreground sm:text-3xl">
            {title}
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-muted">
            {description}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button onClick={goHome}>
              <FontAwesomeIcon icon={faHouse} />
              Go home
            </Button>
          </div>

          <p className="mt-8 w-full border-t border-border-subtle pt-5 text-xs text-muted-secondary">
            If the problem persists, please try again later.
          </p>
        </div>
      </section>
    </main>
  );
}
