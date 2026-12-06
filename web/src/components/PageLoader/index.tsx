import { useHead } from "@unhead/react";
import type { PageLoaderProps } from "./types";

export default function PageLoader({
  component: Component,
  title,
}: Readonly<PageLoaderProps>) {
  useHead({ title });

  return <Component />;
}
