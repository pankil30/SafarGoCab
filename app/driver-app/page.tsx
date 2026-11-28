import type { Metadata } from "next";
import AppPage from "@/components/templates/AppPage";

export const metadata: Metadata = { title: "Driver App" };

export default function DriverApp() {
  return <AppPage kind="driver" />;
}
