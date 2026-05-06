import { CreateJournalEntryDto } from './dto/create-journal-entry.dto';
import { UpdateJournalEntryDto } from './dto/update-journal-entry.dto';
import { JournalService } from './journal.service';
export declare class JournalController {
    private readonly journal;
    constructor(journal: JournalService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        title: string;
        body: string;
        tags: string[];
        createdAt: Date;
        updatedAt: Date;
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
    timeseries(days?: string): Promise<{
        date: string;
        count: number;
        words: number;
    }[]>;
    heatmap(days?: string): Promise<{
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
    tagSummary(): Promise<{
        tag: string;
        count: number;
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
}
