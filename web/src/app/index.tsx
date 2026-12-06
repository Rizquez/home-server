import AppRouter from "@/routes/Router";
import "@/styles/global.css";
import { createHead, UnheadProvider } from "@unhead/react/client";

const head = createHead();

export default function App() {
  return (
    <UnheadProvider head={head}>
      <AppRouter />
    </UnheadProvider>
  );
}
