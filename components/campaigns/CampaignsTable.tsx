"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { formatCurrency, formatNumber } from "@/lib/format";
import { format } from "date-fns";

export default function CampaignsTable({ data }: { data: any[] }) {
  const getStatusColor = (s: string) => {
    switch (s) {
      case "active": return "bg-green-100 text-green-700";
      case "paused": return "bg-yellow-100 text-yellow-700";
      case "completed": return "bg-gray-200 text-gray-700";
      default: return "bg-blue-100 text-blue-700";
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Platforms</TableHead>
          <TableHead>Budget</TableHead>
          <TableHead>Daily Budget</TableHead>
          <TableHead>Created</TableHead>
          <TableHead className="text-right">View</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.map(c => (
          <TableRow key={c.id}>
            <TableCell className="font-medium">{c.name}</TableCell>

            <TableCell>
              <Badge className={getStatusColor(c.status)}>
                {c.status}
              </Badge>
            </TableCell>

            <TableCell>
              {c.platforms.join(", ")}
            </TableCell>

            <TableCell>{formatCurrency(c.budget)}</TableCell>

            <TableCell>{formatCurrency(c.daily_budget)}</TableCell>

            <TableCell>
              {format(new Date(c.created_at), "dd MMM yyyy")}
            </TableCell>

            <TableCell className="text-right">
              <Link
                href={`/campaigns/${c.id}`}
                className="text-blue-600 hover:underline"
              >
                View Insights →
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
