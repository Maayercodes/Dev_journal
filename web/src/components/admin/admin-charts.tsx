"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import type {
  DayOfWeekPoint,
  TagSummary,
  TimeseriesPoint,
  WordBucket,
} from "@/lib/types";

const PIE = ["#34d399", "#60a5fa", "#fbbf24", "#f472b6", "#a78bfa", "#fb7185", "#22d3ee"];

export function EntriesTimelineChart({
  data,
}: {
  data: TimeseriesPoint[];
}) {
  const view = data.map((d) => ({
    date: d.date.slice(5),
    entries: d.count,
  }));
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={view} margin={{ top: 8, right: 16, bottom: 0, left: -10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
        <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#94a3b8" }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: "#94a3b8" }} />
        <Tooltip
          contentStyle={{
            background: "#0f172a",
            border: "1px solid #1f2937",
            fontSize: 11,
          }}
          labelStyle={{ color: "#cbd5e1" }}
        />
        <Line
          type="monotone"
          dataKey="entries"
          stroke="#34d399"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function WordsPerDayChart({ data }: { data: TimeseriesPoint[] }) {
  const view = data.map((d) => ({
    date: d.date.slice(5),
    words: d.words,
  }));
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={view} margin={{ top: 8, right: 16, bottom: 0, left: -10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
        <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#94a3b8" }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: "#94a3b8" }} />
        <Tooltip
          contentStyle={{
            background: "#0f172a",
            border: "1px solid #1f2937",
            fontSize: 11,
          }}
          labelStyle={{ color: "#cbd5e1" }}
        />
        <Bar dataKey="words" fill="#60a5fa" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function TagsPieChart({ data }: { data: TagSummary[] }) {
  const top = data.slice(0, 7);
  const rest = data.slice(7).reduce((acc, t) => acc + t.count, 0);
  const view = rest > 0 ? [...top, { tag: "other", count: rest }] : top;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip
          contentStyle={{
            background: "#0f172a",
            border: "1px solid #1f2937",
            fontSize: 11,
          }}
          labelStyle={{ color: "#cbd5e1" }}
        />
        <Legend wrapperStyle={{ fontSize: 11, color: "#cbd5e1" }} />
        <Pie
          data={view}
          dataKey="count"
          nameKey="tag"
          innerRadius={45}
          outerRadius={80}
          paddingAngle={2}
        >
          {view.map((_, i) => (
            <Cell key={i} fill={PIE[i % PIE.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}

export function WordDistributionChart({ data }: { data: WordBucket[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: -10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
        <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#94a3b8" }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: "#94a3b8" }} />
        <Tooltip
          contentStyle={{
            background: "#0f172a",
            border: "1px solid #1f2937",
            fontSize: 11,
          }}
          labelStyle={{ color: "#cbd5e1" }}
        />
        <Bar dataKey="count" fill="#a78bfa" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DayOfWeekChart({ data }: { data: DayOfWeekPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: -10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
        <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#94a3b8" }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: "#94a3b8" }} />
        <Tooltip
          contentStyle={{
            background: "#0f172a",
            border: "1px solid #1f2937",
            fontSize: 11,
          }}
          labelStyle={{ color: "#cbd5e1" }}
        />
        <Bar dataKey="count" fill="#fbbf24" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
