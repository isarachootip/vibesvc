import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { createTicket, getTicket } from "@/lib/actions";

export async function GET() {
    const results = [];

    try {
        // Test 1: In-Network Ticket
        results.push("1. Creating In-Network Ticket...");
        const formData1 = new FormData();
        formData1.append("customerName", "Thai Watsadu Customer");
        formData1.append("customerPhone", "0811111111");
        formData1.append("model", "PowerDrill 9000");
        formData1.append("serialNumber", "SN-TW-001");
        formData1.append("issueDescription", "Broken switch");
        formData1.append("warrantyStatus", "IN_WARRANTY");
        formData1.append("type", "IN_NETWORK");
        formData1.append("sku", "SKU-12345");
        formData1.append("barcode", "885000012345");

        const res1 = await createTicket(formData1);
        if (!res1.success || !res1.ticketId) throw new Error("Failed to create In-Network ticket");

        const ticket1 = await getTicket(res1.ticketId);
        if (!ticket1) throw new Error("Failed to fetch In-Network ticket");

        if ((ticket1.product as any).type !== "IN_NETWORK") throw new Error("Type mismatch for In-Network");
        if ((ticket1.product as any).sku !== "SKU-12345") throw new Error("SKU mismatch");
        if ((ticket1.product as any).barcode !== "885000012345") throw new Error("Barcode mismatch");
        results.push("   -> Success: In-Network ticket created and verified.");


        // Test 2: Out-of-Network Ticket
        results.push("2. Creating Out-of-Network Ticket...");
        const formData2 = new FormData();
        formData2.append("customerName", "General Customer");
        formData2.append("customerPhone", "0822222222");
        formData2.append("model", "CoolFridge X");
        formData2.append("serialNumber", "SN-GEN-002");
        formData2.append("issueDescription", "Not cooling");
        formData2.append("warrantyStatus", "OUT_OF_WARRANTY");
        formData2.append("type", "OUT_OF_NETWORK");
        formData2.append("brand", "Samsung");
        formData2.append("productType", "Refrigerator");

        const res2 = await createTicket(formData2);
        if (!res2.success || !res2.ticketId) throw new Error("Failed to create Out-of-Network ticket");

        const ticket2 = await getTicket(res2.ticketId);
        if (!ticket2) throw new Error("Failed to fetch Out-of-Network ticket");

        if ((ticket2.product as any).type !== "OUT_OF_NETWORK") throw new Error("Type mismatch for Out-of-Network");
        if ((ticket2.product as any).brand !== "Samsung") throw new Error("Brand mismatch");
        if ((ticket2.product as any).productType !== "Refrigerator") throw new Error("Product Type mismatch");
        results.push("   -> Success: Out-of-Network ticket created and verified.");

        return NextResponse.json({ success: true, log: results });
    } catch (error: any) {
        return NextResponse.json({ success: false, log: results, error: error.message }, { status: 500 });
    }
}
