import MetricsCard from "@/components/ui/MetricsCard";
import { BASE_URL } from "@/lib/api";
import type { Insights } from "@/types/insights";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";


async function getInsightsData() {
  try {
    const res = await fetch(`${BASE_URL}/campaigns/insights`, {
      next: { revalidate: 30 },
    });

    if (!res.ok) throw new Error("Insights API failed");

    const json = await res.json();
    return json.insights as Insights;
  } catch (e) {
    console.error("Insights fetch error:", e);
    return null;
  }
}

export default async function Home() {
  const data = await getInsightsData();

  if (!data) return <p>Failed to load insights</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <MetricsCard title="Total Campaigns" value={formatNumber(data.total_campaigns)} />
<MetricsCard title="Active Campaigns" value={formatNumber(data.active_campaigns)} />
<MetricsCard title="Paused Campaigns" value={formatNumber(data.paused_campaigns)} />
<MetricsCard title="Completed Campaigns" value={formatNumber(data.completed_campaigns)} />

<MetricsCard title="Total Impressions" value={formatNumber(data.total_impressions)} />
<MetricsCard title="Total Clicks" value={formatNumber(data.total_clicks)} />
<MetricsCard title="Total Conversions" value={formatNumber(data.total_conversions)} />

<MetricsCard title="Total Spend" value={formatCurrency(data.total_spend)} />
<MetricsCard title="Avg CTR" value={formatPercent(data.avg_ctr)} />
<MetricsCard title="Avg CPC" value={data.avg_cpc} />
<MetricsCard title="Avg Conversion Rate" value={formatPercent(data.avg_conversion_rate)} />

    </div>
  );
}
