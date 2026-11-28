import type { Metadata } from "next";
import AppPage from "@/components/templates/AppPage";

export const metadata: Metadata = { title: "Vendor App" };

export default function VendorApp() {
  return <AppPage kind="vendor" />;
}
