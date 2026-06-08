import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { createTicket, updateTicketStatus, submitQuotation, getTicket } from "@/lib/actions";

export async function GET() {
    const results = [];
    let ticketId = "";

    try {
        // 1. Create Ticket
        results.push("1. Creating Ticket...");
        const formData = new FormData();
        formData.append("customerName", "Test User");
        formData.append("customerPhone", "0812345678");
        formData.append("model", "Test Model X1");
        formData.append("serialNumber", "SN-TEST-001");
        formData.append("issueDescription", "Test Issue Verification");
        formData.append("warrantyStatus", "OUT_OF_WARRANTY");

        const createRes = await createTicket(formData);
        if (!createRes.success || !createRes.ticketId) throw new Error("Create failed");
        ticketId = createRes.ticketId;
        results.push(`   -> Success: Ticket ID ${ticketId} created.`);

        // 2. GR Receive
        results.push("2. GR Receiving...");
        await updateTicketStatus(ticketId, "GR_RECEIVED", "GR Test Receive");
        let t = await getTicket(ticketId);
        if (t?.status !== "GR_RECEIVED") throw new Error(`Status mismatch: ${t?.status}`);
        results.push("   -> Success: Status is GR_RECEIVED");

        // 3. GR Send to Vendor
        results.push("3. GR Sending to Vendor...");
        await updateTicketStatus(ticketId, "IN_TRANSIT_TO_VENDOR", "Dispatching", {
            channel: "DIRECT_VENDOR",
            vendorReceiver: "Driver A",
            vendorReceiveDate: new Date()
        });
        t = await getTicket(ticketId);
        if (t?.status !== "IN_TRANSIT_TO_VENDOR") throw new Error(`Status mismatch: ${t?.status}`);
        results.push("   -> Success: Status is IN_TRANSIT_TO_VENDOR");

        // 4. Vendor Receive
        results.push("4. Vendor Receiving...");
        await updateTicketStatus(ticketId, "VENDOR_RECEIVED", "Vendor Test Receive");
        t = await getTicket(ticketId);
        if (t?.status !== "VENDOR_RECEIVED") throw new Error(`Status mismatch: ${t?.status}`);
        results.push("   -> Success: Status is VENDOR_RECEIVED");

        // 5. Submit Quotation
        results.push("5. Submitting Quotation...");
        await submitQuotation(ticketId, 1500, 500); // 2000 total
        t = await getTicket(ticketId);
        if (t?.status !== "QUOTATION_PENDING") throw new Error(`Status mismatch: ${t?.status}`);
        if (t?.quotationPartsCost !== 1500) throw new Error("Quotation cost mismatch");
        results.push("   -> Success: Status is QUOTATION_PENDING, Cost recorded.");

        // 6. CS Approve
        results.push("6. CS Approving...");
        await updateTicketStatus(ticketId, "APPROVED", "Customer Approved");
        t = await getTicket(ticketId);
        if (t?.status !== "APPROVED") throw new Error(`Status mismatch: ${t?.status}`);
        results.push("   -> Success: Status is APPROVED");

        // 7. Vendor Start Repair
        results.push("7. Vendor Starting Repair...");
        await updateTicketStatus(ticketId, "REPAIR_IN_PROGRESS", "Wrenching...");
        t = await getTicket(ticketId);
        if (t?.status !== "REPAIR_IN_PROGRESS") throw new Error(`Status mismatch: ${t?.status}`);
        results.push("   -> Success: Status is REPAIR_IN_PROGRESS");

        // 8. Vendor Complete & Return
        results.push("8. Vendor Completing & Returning...");
        await updateTicketStatus(ticketId, "RETURN_TO_BRANCH", "Fixed", { channel: "DIRECT_VENDOR" });
        t = await getTicket(ticketId);
        if (t?.status !== "RETURN_TO_BRANCH") throw new Error(`Status mismatch: ${t?.status}`);
        results.push("   -> Success: Status is RETURN_TO_BRANCH");

        // 9. GR Receive Return
        results.push("9. GR Receiving Return...");
        await updateTicketStatus(ticketId, "READY_FOR_PICKUP", "Back at branch");
        t = await getTicket(ticketId);
        if (t?.status !== "READY_FOR_PICKUP") throw new Error(`Status mismatch: ${t?.status}`);
        results.push("   -> Success: Status is READY_FOR_PICKUP");

        // 10. Close
        results.push("10. Closing Ticket...");
        await updateTicketStatus(ticketId, "CLOSED", "Customer picked up");
        t = await getTicket(ticketId);
        if (t?.status !== "CLOSED") throw new Error(`Status mismatch: ${t?.status}`);
        results.push("   -> Success: Status is CLOSED");

        return NextResponse.json({ success: true, log: results });
    } catch (error: any) {
        return NextResponse.json({ success: false, log: results, error: error.message }, { status: 500 });
    }
}
