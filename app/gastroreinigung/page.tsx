import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("gastroreinigung");

export default function Page() {
  return <ServicePage slug="gastroreinigung" />;
}
