import { createBrowserRouter, RouterProvider } from "react-router";
import routes from "@/routes";
import RouteError from "../RouterError";
import PublicLayout from "@/layouts";

const router = createBrowserRouter(
  routes.map(({ path, component, title }) => ({
    path,
    element: <PublicLayout component={component} title={title} />,
    errorElement: <RouteError />,
  })),
);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
