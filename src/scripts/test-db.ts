import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    try {
        const tickets = await prisma.repairTicket.findMany({
            include: {
                customer: true,
                product: true,
                branch: true,
            },
        });
        console.log("Found", tickets.length, "tickets");
        for (const t of tickets) {
            if (!t.customer) console.error("Ticket", t.id, "has NO customer!");
            if (!t.product) console.error("Ticket", t.id, "has NO product!");
            if (!t.updatedAt) console.error("Ticket", t.id, "has NO updatedAt!");
            
            // test reduce logic
            if (t.status === undefined || t.status === null) {
                console.error("Ticket", t.id, "has null/undefined status!");
            }
        }
    } catch (e) {
        console.error("DB Error:", e);
    } finally {
        await prisma.$disconnect();
    }
}
main();
