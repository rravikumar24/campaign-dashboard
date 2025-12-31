import { BASE_URL } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import MetricsCard from "@/components/ui/MetricsCard";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import { format } from "date-fns";
import LiveInsights from "@/components/campaigns/LiveInsights";   

async function getCampaignFromList(id: string) {
  const res = await fetch(`${BASE_URL}/campaigns`, { cache: "no-store" });
  if (!res.ok) return null;

  const json = await res.json();
  return json.campaigns.find((c: any) => c.id === id) ?? null;
}

async function getCampaignInsights(id: string) {
  const res = await fetch(`${BASE_URL}/campaigns/${id}/insights`, {
    cache: "no-store",
  });
  if (!res.ok) return null;

  const json = await res.json();
  return json.insights;
}

export default async function CampaignDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const campaign = await getCampaignFromList(id);
  const insights = await getCampaignInsights(id);

  if (!campaign) {
    return <p className="text-red-500">Campaign not found</p>;
  }

  return (
    <div className="space-y-6">

     
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{campaign.name}</CardTitle>
        </CardHeader>

        <CardContent className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <p><b>Status:</b> {campaign.status}</p>
            <p><b>Platforms:</b> {campaign.platforms.join(", ")}</p>
          </div>

          <div>
            <p><b>Budget:</b> {formatCurrency(campaign.budget)}</p>
            <p><b>Daily Budget:</b> {formatCurrency(campaign.daily_budget)}</p>
          </div>

          <div>
            <p><b>Brand ID:</b> {campaign.brand_id}</p>
          </div>

          <div>
            <p><b>Created:</b> {format(new Date(campaign.created_at), "dd MMM yyyy")}</p>
          </div>
        </CardContent>
      </Card>


      
      {insights && (
        <Card>
          <CardHeader>
            <CardTitle>Campaign Performance</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <MetricsCard title="Impressions" value={formatNumber(insights.impressions)} />
              <MetricsCard title="Clicks" value={formatNumber(insights.clicks)} />
              <MetricsCard title="Conversions" value={formatNumber(insights.conversions)} />
              <MetricsCard title="Spend" value={formatCurrency(insights.spend)} />

              <MetricsCard title="CTR" value={formatPercent(insights.ctr)} />
              <MetricsCard title="CPC" value={formatCurrency(insights.cpc)} />
              <MetricsCard title="Conversion Rate" value={formatPercent(insights.conversion_rate)} />
              <MetricsCard title="Last Updated" value={format(new Date(insights.timestamp), "dd MMM yyyy • hh:mm a")} />
            </div>
          </CardContent>
        </Card>
      )}


      
      <Card>
        <CardHeader>
          <CardTitle>Live Insights (Real-Time Stream)</CardTitle>
          <p className="text-sm text-muted-foreground">
            Auto-updates from SSE — no refresh required
          </p>
        </CardHeader>

        <CardContent>
          <LiveInsights id={id} />   
        </CardContent>
      </Card>

    </div>
  );
}
