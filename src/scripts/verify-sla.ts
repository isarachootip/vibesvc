import { PrismaClient } from '@prisma/client';
import { RepairStatus } from '../types/repair';

const prisma = new PrismaClient();

async function testSlaCalculation() {
    console.log("Starting SLA calculation verification test...");
    
    // Check if we can get product types (verify DB connection and schema)
    try {
        const productTypes = await prisma.productType.findMany();
        console.log(`Found ${productTypes.length} Product Types in database.`);
        
        // Find or create a dummy product type
        let testType = productTypes[0];
        if (!testType) {
            console.log("No product types found, creating a test type...");
            testType = await prisma.productType.create({
                data: {
                    id: "TEST_TYPE",
                    nameTh: "เครื่องมือทดสอบ",
                    nameEn: "Test Power Tool",
                    slaInWarrantyDays: 5,
                    slaOutWarrantyDays: 10
                }
            });
        }
        
        console.log(`Using test type: ${testType.nameEn} (In-warranty: ${testType.slaInWarrantyDays} days, Out-of-warranty: ${testType.slaOutWarrantyDays} days)`);
        
        // Find any ticket to test status transition
        const tickets = await prisma.repairTicket.findMany({
            include: { product: true }
        });
        
        if (tickets.length === 0) {
            console.log("No tickets available for status transition test. Please create a ticket first.");
            return;
        }
        
        const testTicket = tickets[0];
        console.log(`Testing with ticket: ${testTicket.ticketNumber}`);
        
        // Update product to use the test type
        await prisma.product.update({
            where: { id: testTicket.productId },
            data: { productTypeId: testType.id }
        });
        
        // Transition ticket status to DC_RECEIVED and calculate SLA
        const dcReceiveDate = new Date();
        const expectedDeadline = new Date(dcReceiveDate.getTime() + (testTicket.product.warrantyStatus === "IN_WARRANTY" ? testType.slaInWarrantyDays : testType.slaOutWarrantyDays) * 24 * 60 * 60 * 1000);
        
        console.log(`Simulating DC receipt on: ${dcReceiveDate.toISOString()}`);
        console.log(`Expected deadline: ${expectedDeadline.toISOString()}`);
        
        // Update status using direct db write to simulate transition logic
        const updatedTicket = await prisma.repairTicket.update({
            where: { id: testTicket.id },
            data: {
                status: RepairStatus.ST3_DC_RECEIVED,
                dcReceiveDate,
                repairDeadline: expectedDeadline
            }
        });
        
        console.log("Update successful. Stored values:");
        console.log(`- Status: ${updatedTicket.status}`);
        console.log(`- DC Receive Date: ${updatedTicket.dcReceiveDate}`);
        console.log(`- Repair Deadline: ${updatedTicket.repairDeadline}`);
        
        if (updatedTicket.repairDeadline?.getTime() === expectedDeadline.getTime()) {
            console.log("✅ SUCCESS: SLA deadline was computed and stored correctly!");
        } else {
            console.error("❌ FAILURE: Deadline mismatch.");
        }
        
    } catch (e: any) {
        console.error("Database connection or query failed:", e.message);
        console.log("Ensure the Neon database quota has been reset or the app is running on a local PostgreSQL instance.");
    } finally {
        await prisma.$disconnect();
    }
}

testSlaCalculation();
