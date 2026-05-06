import type {
  DayOfWeekPoint,
  Heatmap,
  JournalEntry,
  StatsSummary,
  TagSummary,
  TimeseriesPoint,
  WordBucket,
} from "./types";

const baseUrl = () =>
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${baseUrl()}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(text || res.statusText);
  }
  return text ? (JSON.parse(text) as T) : (undefined as T);
}

export async function listEntries(): Promise<JournalEntry[]> {
  return request<JournalEntry[]>("/entries");
}

export async function getEntry(id: string): Promise<JournalEntry> {
  return request<JournalEntry>(`/entries/${id}`);
}

export async function createEntry(data: {
  title: string;
  body: string;
  tags?: string[];
}): Promise<JournalEntry> {
  return request<JournalEntry>("/entries", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateEntry(
  id: string,
  data: Partial<{ title: string; body: string; tags: string[] }>,
): Promise<JournalEntry> {
  return request<JournalEntry>(`/entries/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteEntry(id: string): Promise<void> {
  const res = await fetch(`${baseUrl()}/entries/${id}`, {
    method: "DELETE",
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(text || res.statusText);
  }
}

export async function getTagSummary(): Promise<TagSummary[]> {
  return request<TagSummary[]>("/entries/tags/summary");
}

export async function getStats(): Promise<StatsSummary> {
  return request<StatsSummary>("/entries/stats/summary");
}

export async function getTimeseries(days = 30): Promise<TimeseriesPoint[]> {
  return request<TimeseriesPoint[]>(`/entries/stats/timeseries?days=${days}`);
}

export async function getHeatmap(days = 90): Promise<Heatmap> {
  return request<Heatmap>(`/entries/stats/heatmap?days=${days}`);
}

export async function getWordDistribution(): Promise<WordBucket[]> {
  return request<WordBucket[]>("/entries/stats/word-distribution");
}

export async function getDayOfWeek(): Promise<DayOfWeekPoint[]> {
  return request<DayOfWeekPoint[]>("/entries/stats/day-of-week");
}
