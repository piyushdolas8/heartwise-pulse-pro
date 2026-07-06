import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { detectPeaks, generateECG } from "@/lib/mock-data";

export function EcgChart({
  data,
  height = 260,
  showPeaks = false,
  showFiltered = false,
}: {
  data?: { t: number; v: number }[];
  height?: number;
  showPeaks?: boolean;
  showFiltered?: boolean;
}) {
  const signal = useMemo(() => data ?? generateECG(600, 74), [data]);
  const filtered = useMemo(
    () =>
      signal.map((p, i, arr) => ({
        t: p.t,
        v: arr[i - 1] ? (p.v * 0.6 + arr[i - 1].v * 0.4) : p.v,
      })),
    [signal],
  );
  const peaks = useMemo(() => (showPeaks ? detectPeaks(signal) : []), [signal, showPeaks]);

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={signal} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="2 4" vertical={false} />
          <XAxis dataKey="t" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} domain={[-0.6, 1.5]} width={30} />
          <Tooltip
            contentStyle={{
              background: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              fontSize: 12,
            }}
            labelFormatter={(l) => `t = ${l}s`}
            formatter={(v: number) => [`${v.toFixed(3)} mV`, "Amplitude"]}
          />
          <Line type="monotone" dataKey="v" data={signal} stroke="var(--primary)" strokeWidth={1.5} dot={false} isAnimationActive={false} name="Original" />
          {showFiltered && (
            <Line type="monotone" dataKey="v" data={filtered} stroke="var(--accent)" strokeWidth={1.5} dot={false} isAnimationActive={false} name="Filtered" />
          )}
          {peaks.map((p) => (
            <ReferenceDot key={p.idx} x={p.t} y={p.v} r={4} fill="var(--destructive)" stroke="var(--background)" />
          ))}
          {showFiltered && <Legend wrapperStyle={{ fontSize: 12 }} />}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AreaMini({ data, color = "var(--primary)" }: { data: { x: string | number; y: number }[]; color?: string }) {
  return (
    <ResponsiveContainer width="100%" height={60}>
      <AreaChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={`grad-${color}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity={0.35} />
            <stop offset="1" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="y" stroke={color} strokeWidth={2} fill={`url(#grad-${color})`} isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function useEcgSample() {
  const [seed] = useState(() => Math.random());
  return useMemo(() => generateECG(600, 65 + Math.floor(seed * 20)), [seed]);
}
