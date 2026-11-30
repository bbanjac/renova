import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("entruempelung");

export default function Page() {
  return <ServicePage slug="entruempelung" />;
}
