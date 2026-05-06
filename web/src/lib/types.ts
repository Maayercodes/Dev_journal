export type JournalEntry = {
  id: string;
  title: string;
  body: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

export type TagSummary = { tag: string; count: number };

export type StatsSummary = {
  total: number;
  firstEntryAt: string | null;
  lastEntryAt: string | null;
  totalWords: number;
  avgWordsPerEntry: number;
  uniqueTags: number;
  totalTagsUsed: number;
  entriesLast7: number;
  entriesLast30: number;
};

export type TimeseriesPoint = {
  date: string;
  count: number;
  words: number;
};

export type Heatmap = {
  max: number;
  days: { date: string; count: number; intensity: number }[];
};

export type WordBucket = { label: string; count: number };

export type DayOfWeekPoint = { day: string; count: number };
