import { BASE_URL } from "@/lib/api";
import CampaignsTable from "@/components/campaigns/CampaignsTable";

async function getCampaigns() {
  const res = await fetch(`${BASE_URL}/campaigns`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) throw new Error("Failed to fetch campaigns");

  const json = await res.json();
  return json.campaigns;  
}


export default async function CampaignsPage() {
  const campaigns = await getCampaigns();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Campaigns</h2>
      <CampaignsTable data={campaigns} />
    </div>
  );
}
