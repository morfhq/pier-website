import { PlatformPage } from "@/components/PlatformPage";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = pageMetadata("windows");

export default function Page({ params }: PageProps<"/[lang]/windows">) {
  return <PlatformPage params={params} page="windows" />;
}
