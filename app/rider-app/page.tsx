import type { Metadata } from "next";
import AppPage from "@/components/templates/AppPage";

export const metadata: Metadata = { title: "Rider App" };

export default function RiderApp() {
  return <AppPage kind="rider" />;
}
