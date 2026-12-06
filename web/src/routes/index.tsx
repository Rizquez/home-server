import Home from "@/pages/Home";
import Privacy from "@/pages/Privacy";
import { paths } from "./paths";
import type { RouteDefinition } from "./types";

const routes: RouteDefinition[] = [
  {
    path: paths.home.href,
    component: Home,
    title: paths.home.title,
  },
  {
    path: paths.privacy.href,
    component: Privacy,
    title: paths.privacy.title,
  },
];

export default routes;
