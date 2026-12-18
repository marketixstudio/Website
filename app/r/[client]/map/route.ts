import { reviewClients } from "@/content/review-clients";
import { recordStat } from "@/lib/review-stats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Link previews (WhatsApp, Slack...) and crawlers fetch the URL too; they are not scans.
const notAPerson = /bot|crawl|spider|preview|facebookexternalhit|whatsapp|slack|telegram|discord|curl|wget|python|headless/i;

/**
 * Printed "find us on Google Maps" QR: /r/<slug>/map counts the scan (shown on /r/reports),
 * then sends the phone to the client's Maps listing. The printed code never has to change:
 * update mapsUrl in content/review-clients.ts instead.
 */
export async function GET(request: Request, { params }: { params: { client: string } }) {
  const client = reviewClients[params.client];
  if (!client?.active || !client.mapsUrl) return new Response("Not found", { status: 404 });

  if (request.method === "GET" && !notAPerson.test(request.headers.get("user-agent") ?? "")) {
    await recordStat(client.slug, "maps_scan");
  }
  return new Response(null, {
    status: 302,
    headers: { Location: client.mapsUrl, "Cache-Control": "no-store" },
  });
}
