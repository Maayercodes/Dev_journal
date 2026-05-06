"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("@prisma/client");
const pg_1 = require("pg");
const url = process.env.DATABASE_URL;
if (!url) {
    console.error('DATABASE_URL is not set. Please configure .env first.');
    process.exit(1);
}
const pool = new pg_1.Pool({ connectionString: url });
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
function pickMany(arr, min, max) {
    const n = Math.floor(Math.random() * (max - min + 1)) + min;
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n);
}
const TAG_POOL = [
    'standup',
    'ship',
    'bug',
    'idea',
    'todo',
    'learn',
    'frontend',
    'backend',
    'devops',
    'review',
    'deploy',
    'meeting',
    'design',
    'refactor',
    'docs',
    'perf',
];
const TITLE_POOL = [
    'Daily standup notes',
    'Shipped feature x',
    'Hot fix for login bug',
    'Refactored auth module',
    'Read about server components',
    'Explored Prisma 7 adapter',
    'Pair programming with team',
    'Reviewed PRs from team',
    'Spent the day debugging',
    'Wrote new docs',
    'Improved API response time',
    'Cleaned up test suite',
    'Onboarded a new dev',
    'Sketched UI for dashboard',
    'Sprint retro takeaways',
    'Deployed staging environment',
    'Investigated flaky test',
    'Cleaned up env vars',
    'Migrated to new logger',
    'Set up CI workflow',
    'Tried new editor plugin',
    'Coffee + planning',
    'Learning Rust basics',
    'Read Designing Data-Intensive Apps',
    'Late-night ship',
];
const BODY_PARTS = [
    '* Worked through the auth flow and noticed jwt payload was not refreshing on profile updates.',
    '* Pair-programmed with Sara to fix the flaky stats test, ended up adding a fake clock.',
    '* Reviewed Ahmed PR for the cache layer; pushed back on the global state and suggested a per-request cache.',
    '* Tried Tailwind v4 in a scratch project; the new CSS-first config feels nice.',
    '* Spent ~2h debugging Prisma migration with a Neon pooler; switching to direct URL fixed it.',
    '* Wrote a tiny script to seed the dev DB so charts have realistic data.',
    '* Read a great post on indexes and now want to audit our slow queries.',
    '* Customer reported a 500 on the comments endpoint, root cause was a missing await.',
    '* Notes for tomorrow: refactor the JournalService stats methods, add tests.',
    '* Cleaned up env.example, removed two stale variables that nobody uses.',
    '* Watched a NestJS deep-dive; really like how Modules + DI scale.',
    '* Did a small UI pass on the entries page, swapped emoji bullets for icons.',
    '* Tried two prompt strategies for the AI helper, kept the simpler one.',
    '* Architecture diagram update: split read/write responsibilities for the journal model.',
];
function randomBody() {
    const lines = pickMany(BODY_PARTS, 3, 7);
    return `${pickRandom(['Today', 'Quick log', 'EOD log', 'Notes'])}: \n\n${lines.join('\n')}`;
}
function daysAgo(days, hourJitter = true) {
    const d = new Date();
    d.setUTCHours(hourJitter ? 8 + Math.floor(Math.random() * 12) : 12, 0, 0, 0);
    d.setUTCDate(d.getUTCDate() - days);
    return d;
}
async function main() {
    console.log('Seeding dev-journal...');
    await prisma.journalEntry.deleteMany();
    const totalEntries = 75;
    let created = 0;
    for (let i = 0; i < totalEntries; i++) {
        const day = Math.floor(Math.random() * 89);
        const createdAt = daysAgo(day);
        await prisma.journalEntry.create({
            data: {
                title: pickRandom(TITLE_POOL),
                body: randomBody(),
                tags: pickMany(TAG_POOL, 1, 4),
                createdAt,
                updatedAt: createdAt,
            },
        });
        created++;
    }
    console.log(`Done. Inserted ${created} journal entries spread over the last 90 days.`);
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
});
//# sourceMappingURL=seed.js.map