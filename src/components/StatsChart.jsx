"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const COLORS = { General: "#a855f7", Event: "#3b82f6", Urgent: "#ef4444" };

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white shadow-xl">
      <p className="font-medium">{payload[0].payload.name}</p>
      <p className="text-gray-400">{payload[0].value} announcement{payload[0].value !== 1 ? "s" : ""}</p>
    </div>
  );
};

export default function StatsChart({ stats }) {
  const data = [
    { name: "General", value: stats.general },
    { name: "Event",   value: stats.events  },
    { name: "Urgent",  value: stats.urgent  },
  ];

  return (
    <div className="bg-gray-950 border border-gray-800 rounded-2xl p-4 sm:p-5 h-[220px] flex flex-col">
      <h3 className="text-white font-semibold text-sm mb-3 shrink-0">By Category</h3>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={28}>
            <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name]} fillOpacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
