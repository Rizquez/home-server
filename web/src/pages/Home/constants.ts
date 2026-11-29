import {
  faDrawPolygon,
  faImage,
  faLock,
} from "@fortawesome/free-solid-svg-icons";
import type { AppData } from "./components/Cards/interfaces";

export const applications: AppData[] = [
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
