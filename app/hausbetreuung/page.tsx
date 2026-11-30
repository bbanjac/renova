import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("hausbetreuung");

export default function Page() {
  return <ServicePage slug="hausbetreuung" />;
}
