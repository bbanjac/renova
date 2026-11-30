import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("unterhaltsreinigung");

export default function Page() {
  return <ServicePage slug="unterhaltsreinigung" />;
}
