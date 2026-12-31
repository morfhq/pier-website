import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = pageMetadata("privacy");

export default function Page({ params }: PageProps<"/[lang]/privacy">) {
  return <LegalPage params={params} page="privacy" />;
}
