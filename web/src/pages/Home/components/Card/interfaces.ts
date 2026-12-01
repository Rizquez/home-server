import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";

export interface AppData {
  id: string;
  name: string;
  description: string;
  category: string;
  url: string;
  image: IconDefinition;
  background: string;
  access: string;
  icon: IconDefinition;
}

export interface CardProps {
  app: AppData;
}
