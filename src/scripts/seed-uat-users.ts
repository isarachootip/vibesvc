import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const users = [
        { username: 'test_cs', name: 'Test CS User', role: 'CS', password: '1234' },
        { username: 'test_gr', name: 'Test GR User', role: 'GR', password: '1234' },
        { username: 'test_dc', name: 'Test DC User', role: 'DC', password: '1234' },
        { username: 'test_am', name: 'Test Admin User', role: 'ADMIN', password: '1234' },
    ];

    for (const u of users) {
        const existing = await prisma.user.findUnique({ where: { username: u.username } });
        if (existing) {
            console.log(`User "${u.username}" already exists, skipping.`);
            continue;
        }
        const created = await prisma.user.create({ data: u });
        console.log(`✅ Created: ${created.username} (${created.role})`);
    }

    console.log('\nAll UAT users ready!');
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
