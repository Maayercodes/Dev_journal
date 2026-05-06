"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JournalService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
function wordCount(text) {
    if (!text)
        return 0;
    return text.trim().split(/\s+/).filter(Boolean).length;
}
let JournalService = class JournalService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.journalEntry.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const row = await this.prisma.journalEntry.findUnique({ where: { id } });
        if (!row) {
            throw new common_1.NotFoundException(`Entry ${id} not found`);
        }
        return row;
    }
    create(dto) {
        return this.prisma.journalEntry.create({
            data: {
                title: dto.title,
                body: dto.body,
                tags: dto.tags ?? [],
            },
        });
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.journalEntry.update({
            where: { id },
            data: {
                ...(dto.title !== undefined && { title: dto.title }),
                ...(dto.body !== undefined && { body: dto.body }),
                ...(dto.tags !== undefined && { tags: dto.tags }),
            },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.journalEntry.delete({ where: { id } });
    }
    async tagSummary() {
        const rows = await this.prisma.journalEntry.findMany({
            select: { tags: true },
        });
        const counts = new Map();
        for (const r of rows) {
            for (const t of r.tags) {
                const key = t.trim().toLowerCase();
                if (!key)
                    continue;
                counts.set(key, (counts.get(key) ?? 0) + 1);
            }
        }
        return [...counts.entries()]
            .map(([tag, count]) => ({ tag, count }))
            .sort((a, b) => b.count - a.count);
    }
    async stats() {
        const total = await this.prisma.journalEntry.count();
        const first = await this.prisma.journalEntry.findFirst({
            orderBy: { createdAt: 'asc' },
            select: { createdAt: true },
        });
        const last = await this.prisma.journalEntry.findFirst({
            orderBy: { createdAt: 'desc' },
            select: { createdAt: true },
        });
        const allEntries = await this.prisma.journalEntry.findMany({
            select: { body: true, tags: true },
        });
        const totalWords = allEntries.reduce((acc, e) => acc + wordCount(e.body), 0);
        const totalTagsUsed = allEntries.reduce((acc, e) => acc + e.tags.length, 0);
        const uniqueTags = new Set();
        for (const e of allEntries) {
            for (const t of e.tags)
                uniqueTags.add(t.trim().toLowerCase());
        }
        const now = new Date();
        const last7 = new Date(now);
        last7.setUTCDate(now.getUTCDate() - 7);
        const last30 = new Date(now);
        last30.setUTCDate(now.getUTCDate() - 30);
        const [entriesLast7, entriesLast30] = await Promise.all([
            this.prisma.journalEntry.count({ where: { createdAt: { gte: last7 } } }),
            this.prisma.journalEntry.count({ where: { createdAt: { gte: last30 } } }),
        ]);
        return {
            total,
            firstEntryAt: first?.createdAt ?? null,
            lastEntryAt: last?.createdAt ?? null,
            totalWords,
            avgWordsPerEntry: total === 0 ? 0 : Math.round(totalWords / total),
            uniqueTags: uniqueTags.size,
            totalTagsUsed,
            entriesLast7,
            entriesLast30,
        };
    }
    async timeseries(days = 30) {
        const since = new Date();
        since.setUTCHours(0, 0, 0, 0);
        since.setUTCDate(since.getUTCDate() - (days - 1));
        const rows = await this.prisma.journalEntry.findMany({
            where: { createdAt: { gte: since } },
            select: { createdAt: true, body: true },
        });
        const buckets = new Map();
        for (let i = 0; i < days; i++) {
            const d = new Date(since);
            d.setUTCDate(since.getUTCDate() + i);
            buckets.set(d.toISOString().slice(0, 10), { count: 0, words: 0 });
        }
        for (const r of rows) {
            const key = r.createdAt.toISOString().slice(0, 10);
            const b = buckets.get(key);
            if (!b)
                continue;
            b.count += 1;
            b.words += wordCount(r.body);
        }
        return [...buckets.entries()].map(([date, v]) => ({
            date,
            count: v.count,
            words: v.words,
        }));
    }
    async heatmap(days = 90) {
        const series = await this.timeseries(days);
        const max = series.reduce((m, s) => (s.count > m ? s.count : m), 0);
        return {
            max,
            days: series.map((s) => ({
                date: s.date,
                count: s.count,
                intensity: max === 0 ? 0 : s.count / max,
            })),
        };
    }
    async wordDistribution() {
        const all = await this.prisma.journalEntry.findMany({
            select: { body: true },
        });
        const buckets = [
            { label: '0-50', min: 0, max: 50, count: 0 },
            { label: '51-150', min: 51, max: 150, count: 0 },
            { label: '151-300', min: 151, max: 300, count: 0 },
            { label: '301-600', min: 301, max: 600, count: 0 },
            { label: '601-1000', min: 601, max: 1000, count: 0 },
            { label: '1000+', min: 1001, max: Infinity, count: 0 },
        ];
        for (const e of all) {
            const w = wordCount(e.body);
            const b = buckets.find((b) => w >= b.min && w <= b.max);
            if (b)
                b.count += 1;
        }
        return buckets.map(({ label, count }) => ({ label, count }));
    }
    async dayOfWeek() {
        const all = await this.prisma.journalEntry.findMany({
            select: { createdAt: true },
        });
        const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const counts = new Array(7).fill(0);
        for (const e of all) {
            counts[e.createdAt.getUTCDay()] += 1;
        }
        return labels.map((label, i) => ({ day: label, count: counts[i] }));
    }
};
exports.JournalService = JournalService;
exports.JournalService = JournalService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], JournalService);
//# sourceMappingURL=journal.service.js.map