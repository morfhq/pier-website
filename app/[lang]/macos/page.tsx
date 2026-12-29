import { PlatformPage } from "@/components/PlatformPage";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = pageMetadata("macos");

export default function Page({ params }: PageProps<"/[lang]/macos">) {
  return <PlatformPage params={params} page="macos" />;
}
