import { PrismaService } from '../prisma/prisma.service';
import { CreateJournalEntryDto } from './dto/create-journal-entry.dto';
import { UpdateJournalEntryDto } from './dto/update-journal-entry.dto';
export declare class JournalService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        title: string;
        body: string;
        tags: string[];
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        title: string;
        body: string;
        tags: string[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateJournalEntryDto): import("@prisma/client").Prisma.Prisma__JournalEntryClient<{
        id: string;
        title: string;
        body: string;
        tags: string[];
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, dto: UpdateJournalEntryDto): Promise<{
        id: string;
        title: string;
        body: string;
        tags: string[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        title: string;
        body: string;
        tags: string[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    tagSummary(): Promise<{
        tag: string;
        count: number;
    }[]>;
    stats(): Promise<{
        total: number;
        firstEntryAt: Date | null;
        lastEntryAt: Date | null;
        totalWords: number;
        avgWordsPerEntry: number;
        uniqueTags: number;
        totalTagsUsed: number;
        entriesLast7: number;
        entriesLast30: number;
    }>;
    timeseries(days?: number): Promise<{
        date: string;
        count: number;
        words: number;
    }[]>;
    heatmap(days?: number): Promise<{
        max: number;
        days: {
            date: string;
            count: number;
            intensity: number;
        }[];
    }>;
    wordDistribution(): Promise<{
        label: string;
        count: number;
    }[]>;
    dayOfWeek(): Promise<{
        day: string;
        count: any;
    }[]>;
}
