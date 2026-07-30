import type { Metadata } from "next";
import { StyleAtlas } from "./style-atlas";

export const metadata: Metadata = {
  title: "Visual Style Atlas · Kinetic UI Lab",
  description:
    "Explore named interface styles, compare live specimens, tune parameters, and copy React and CSS.",
};

export const dynamic = "force-static";

export default function StyleAtlasPage() {
  return <StyleAtlas />;
}
