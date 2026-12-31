import {
  faDrawPolygon,
  faGlobe,
  faImage,
  faLock,
  faWallet,
} from "@fortawesome/free-solid-svg-icons";
import type { AppData } from "../../components/Card/interfaces";

export const applications: AppData[] = [
  {
    id: "household-economics",
    name: "Household Economics",
    description: "Manage your household finances, budgets, income and expenses",
    category: "Finance",
    url: "https://household-economics.pekafamily.com/",
    image: faWallet,
    background: "bg-card-peach",
    access: "Public access",
    icon: faGlobe,
  },
  {
    id: "vectorcraft",
    name: "VectorCraft",
    description: "Design and edit vector graphics without installing anything",
    category: "Design",
    url: "https://peka-server.tailc6dac4.ts.net/vectorcraft/",
    image: faDrawPolygon,
    background: "bg-card-lime",
    access: "Private access",
    icon: faLock,
  },
  {
    id: "photocraft",
    name: "PhotoCraft",
    description: "Edit images and photos without installing anything",
    category: "Image",
    url: "https://peka-server.tailc6dac4.ts.net/photocraft/",
    image: faImage,
    background: "bg-card-lilac",
    access: "Private access",
    icon: faLock,
  },
];
