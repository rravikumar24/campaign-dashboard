"use client";

import { useEffect, useState } from "react";
import type { InsightStream } from "@/types/InsightStream";
import MetricsCard from "@/components/ui/MetricsCard";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";

export default function LiveInsights({ id }: { id: string }) {
  const [data, setData] = useState<InsightStream | null>(null);

  useEffect(() => {
    const url = `https://mixo-fe-backend-task.vercel.app/campaigns/${id}/insights/stream`;
    const stream = new EventSource(url);

    stream.onmessage = (event) => {
      const parsed: InsightStream = JSON.parse(event.data);
      setData(parsed);
    };

    stream.onerror = () => {
      console.warn("Stream closed");
      stream.close();
    };

    return () => stream.close();
  }, [id]);

  if (!data)
    return <p className="text-sm text-muted-foreground">Waiting for live data…</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <MetricsCard title="Impressions" value={formatNumber(data.impressions)} />
      <MetricsCard title="Clicks" value={formatNumber(data.clicks)} />
      <MetricsCard title="Conversions" value={formatNumber(data.conversions)} />
      <MetricsCard title="Spend" value={formatCurrency(data.spend)} />

      <MetricsCard title="CTR" value={formatPercent(data.ctr)} />
      <MetricsCard title="CPC" value={formatCurrency(data.cpc)} />
      <MetricsCard title="Conversion Rate" value={formatPercent(data.conversion_rate)} />
      <MetricsCard title="Updated" value={new Date(data.timestamp).toLocaleTimeString()} />
    </div>
  );
}
