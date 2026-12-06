import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";
import type { PublicLayoutProps } from "./types";
import { ScrollRestoration } from "react-router";

export default function PublicLayout({
  component,
  title,
}: Readonly<PublicLayoutProps>) {
  return (
    <div className="mx-auto flex min-h-screen w-[calc(100%-88px)] max-w-297.5 flex-col max-lg:w-[calc(100%-36px)]">
      <Header />

      <main className="flex-1 py-12">
        <PageLoader component={component} title={title} />
      </main>

      <Footer />
      <ScrollRestoration />
    </div>
  );
}
