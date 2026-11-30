import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("grundreinigung");

export default function Page() {
  return <ServicePage slug="grundreinigung" />;
}
