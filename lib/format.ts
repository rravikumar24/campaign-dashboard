export const formatCurrency = (v: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(v);

export const formatNumber = (v: number) =>
  new Intl.NumberFormat("en-IN").format(v);

export const formatPercent = (v: number, digits = 2) =>
  `${v.toFixed(digits)}%`;
