import { useEffect, useState } from "react";

type Row = { day: string; value: number };

export function SalesChart({ data }: { data: Row[] }) {
  const [mod, setMod] = useState<typeof import("recharts") | null>(null);
  useEffect(() => {
    void import("recharts").then(setMod);
  }, []);
  if (!mod) return <div className="h-56 rounded-lg bg-mist" />;
  const { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } = mod;
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="day" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey="value" fill="var(--color-navy)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
