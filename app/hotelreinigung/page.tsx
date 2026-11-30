import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("hotelreinigung");

export default function Page() {
  return <ServicePage slug="hotelreinigung" />;
}
