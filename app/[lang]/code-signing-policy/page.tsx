import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = pageMetadata("code-signing-policy");

export default function Page({ params }: PageProps<"/[lang]/code-signing-policy">) {
  return <LegalPage params={params} page="code-signing-policy" />;
}
