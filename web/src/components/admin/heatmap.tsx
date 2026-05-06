import type { Heatmap as HeatmapData } from "@/lib/types";

function colorForIntensity(intensity: number, count: number): string {
  if (count === 0) return "bg-muted/40";
  if (intensity > 0.75) return "bg-emerald-400";
  if (intensity > 0.5) return "bg-emerald-500/80";
  if (intensity > 0.25) return "bg-emerald-600/70";
  return "bg-emerald-700/60";
}

export function ActivityHeatmap({ data }: { data: HeatmapData }) {
  const cellsByWeek: HeatmapData["days"][] = [];
  let current: HeatmapData["days"] = [];
  for (const day of data.days) {
    current.push(day);
    if (current.length === 7) {
      cellsByWeek.push(current);
      current = [];
    }
  }
  if (current.length > 0) cellsByWeek.push(current);

  return (
    <div className="flex flex-wrap gap-[2px]">
      {cellsByWeek.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-[2px]">
          {week.map((d) => (
            <div
              key={d.date}
              title={`${d.date}: ${d.count} entries`}
              className={`size-3 rounded-sm ${colorForIntensity(d.intensity, d.count)}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
