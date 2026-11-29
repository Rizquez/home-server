import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Cards from "./components/Cards";
import { applications } from "./constants";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredApps = applications.filter((app) =>
    `${app.name} ${app.description} ${app.category}`
      .toLocaleLowerCase("en")
      .includes(search.trim().toLocaleLowerCase("en")),
  );

  return (
    <div className="mx-auto flex min-h-screen w-[calc(100%-88px)] max-w-297.5 flex-col max-lg:w-[calc(100%-36px)]">
      <Header />

      <main className="flex-1 py-12">
        <section>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-4 text-xs font-bold tracking-widest text-primary">
                CATALOG
              </p>

              <h1 className="flex items-center gap-2 text-3xl font-bold tracking-tight text-foreground">
                Available apps
                <span className="rounded-md bg-primary px-2 py-1 text-xs font-bold tracking-normal text-background">
                  {String(applications.length).padStart(2, "0")}
                </span>
              </h1>
            </div>

            <label className="flex w-full items-center gap-3 rounded-xl border border-border bg-surface-secondary px-4 py-3 text-muted focus-within:border-primary sm:w-64">
              <FontAwesomeIcon icon={faMagnifyingGlass} />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search for an app..."
                aria-label="Search for an app"
                className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-secondary"
              />
            </label>
          </div>

          {filteredApps.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredApps.map((app) => (
                <Cards key={app.id} app={app} />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-border p-8 text-center text-muted">
              No applications were found.
            </p>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
