import { buildLlmsTxt } from "@/lib/llms";
import { getLatestVersion } from "@/lib/release";

export async function GET() {
  return new Response(buildLlmsTxt(await getLatestVersion()), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
