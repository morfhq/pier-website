import { PlatformPage } from "@/components/PlatformPage";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = pageMetadata("linux");

export default function Page({ params }: PageProps<"/[lang]/linux">) {
  return <PlatformPage params={params} page="linux" />;
}
