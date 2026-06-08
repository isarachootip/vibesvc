"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { RepairStatus } from "@/types/repair"; // Ensure this matches usage
import { getSession } from "@/lib/auth";

export async function createTicket(formData: FormData) {
    const customerName = formData.get("customerName") as string;
    const customerPhone = formData.get("customerPhone") as string;
    const customerEmail = formData.get("customerEmail") as string;

    const model = formData.get("model") as string;
    const serialNumber = formData.get("serialNumber") as string;
    const issueDescription = formData.get("issueDescription") as string;
    const warrantyStatus = formData.get("warrantyStatus") as string;

    const type = formData.get("type") as string;
    const brand = formData.get("brand") as string;
    const productType = formData.get("productType") as string;
    const sku = formData.get("sku") as string;
    const barcode = formData.get("barcode") as string;


    // Get Branch ID from Session
    const session = await getSession();
    const branchId = session?.user?.branchId || null;

    const damageType = formData.get("damageType") as string;
    const accessories = formData.get("accessories") as string;

    // Handle Image Upload (Basic Base64 Logic)
    const imageFiles = formData.getAll("images") as File[];
    const imageUrls: string[] = [];

    for (const file of imageFiles) {
        if (file.size > 0 && file.size <= 5 * 1024 * 1024) { // 5MB Limit per file
            try {
                const buffer = await file.arrayBuffer();
                const base64 = Buffer.from(buffer).toString("base64");
                const mimeType = file.type;
                imageUrls.push(`data:${mimeType};base64,${base64}`);
            } catch (e) {
                console.error("Failed to process image", e);
            }
        }
    }

    try {
        // Transaction to create Customer, Product, and Ticket
        const ticket = await prisma.$transaction(async (tx: any) => {
            // 1. Create or Connect Customer (Simplified: Always create new for now, or find by phone)
            const customer = await tx.customer.create({
                data: {
                    name: customerName,
                    phone: customerPhone,
                    email: customerEmail,
                }
            });

            // 2. Create Product
            const product = await tx.product.create({
                data: {
                    model,
                    serialNumber,
                    issueDescription,
                    warrantyStatus,
                    type,           // New Field
                    brand,          // New Field
                    productType,    // New Field
                    sku,            // New Field
                    barcode,        // New Field
                    damageType,     // New Field
                    accessories,    // New Field
                    images: imageUrls
                }
            });

            // 3. Create Ticket
            const newTicket = await tx.repairTicket.create({
                data: {
                    ticketNumber: `JO-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`, // JO-YYYYMMDD-NNNN
                    status: RepairStatus.ST1_CS_INTAKE,
                    channel: "via_DC", // Default, can be updated later
                    branchId: branchId || null,
                    customerId: customer.id,
                    productId: product.id,
                    logs: {
                        create: {
                            status: RepairStatus.ST1_CS_INTAKE,
                            updatedBy: "CS-System",
                            notes: "Ticket Created"
                        }
                    }
                }
            });

            return newTicket;
        });

        revalidatePath("/cs");
        return { success: true, ticketId: ticket.id };
    } catch (error) {
        console.error("Failed to create ticket:", error);
        return { success: false, error: "Database transaction failed" };
    }
}

export async function getTickets() {
    const session = await getSession();
    const branchId = session?.user?.branchId;

    try {
        const where: any = branchId ? { branchId } : {};

        const tickets = await prisma.repairTicket.findMany({
            where,
            include: {
                customer: true,
                product: true,
                branch: true,
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        return tickets;
    } catch (error) {
        console.error("Database connection failed", error);
        return []; // Return empty if DB not connected yet
    }
}

// User Management Actions

export async function createUser(formData: FormData) {
    const username = formData.get("username") as string;
    const password = formData.get("password") as string; // Ideally should be hashed
    const name = formData.get("name") as string;
    const role = formData.get("role") as string;
    const branchId = formData.get("branchId") as string;

    try {
        await prisma.user.create({
            data: {
                username,
                password, // Note: Storing plain text for now as requested. SHOULD HASH for production.
                name,
                role,
                branchId: branchId || null
            }
        });
        revalidatePath("/admin/users");
        return { success: true };
    } catch (error) {
        console.error("Failed to create user:", error);
        return { success: false, error: "Failed to create user" };
    }
}


export async function getUser(id: string) {
    try {
        return await prisma.user.findUnique({
            where: { id },
            include: { branch: true }
        });
    } catch (error) {
        console.error("Failed to fetch user:", error);
        return null;
    }
}

export async function updateUser(id: string, formData: FormData) {
    const name = formData.get("name") as string;
    const username = formData.get("username") as string;
    const role = formData.get("role") as string;
    const branchId = formData.get("branchId") as string;
    const password = formData.get("password") as string;

    try {
        const updateData: any = {
            name,
            username,
            role,
            branchId: branchId || null
        };

        if (password) {
            updateData.password = password; // Note: Storing plain text for now as requested. SHOULD HASH for production.
        }

        await prisma.user.update({
            where: { id },
            data: updateData
        });
        revalidatePath("/admin/users");
        return { success: true };
    } catch (error) {
        console.error("Failed to update user:", error);
        return { success: false, error: "Failed to update user" };
    }
}

export async function getUsers() {
    try {
        return await prisma.user.findMany({
            orderBy: { createdAt: 'desc' },
            include: { branch: true }
        });
    } catch (error) {
        console.error("Failed to fetch users:", error);
        return [];
    }
}

export async function deleteUser(id: string) {
    try {
        await prisma.user.delete({
            where: { id }
        });
        revalidatePath("/admin/users");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete user:", error);
        return { success: false, error: "Failed to delete user" };
    }
}

// Branch Management Actions

export async function createBranch(formData: FormData) {
    const name = formData.get("name") as string;
    const shortName = formData.get("shortName") as string;

    if (!name || !shortName) {
        return { success: false, error: "Name and Short Name are required" };
    }

    try {
        // 1. Count existing branches with this shortName
        const count = await prisma.branch.count({
            where: {
                shortName: shortName
            }
        });

        // 2. Generate new code (e.g. BNN-001)
        const sequence = count + 1;
        const code = `${shortName}-${sequence.toString().padStart(3, '0')}`;

        await prisma.branch.create({
            data: {
                name,
                shortName,
                code,
                status: "OPEN"
            }
        });
        revalidatePath("/admin/branches");
        return { success: true };
    } catch (error) {
        console.error("Failed to create branch:", error);
        return { success: false, error: "Failed to create branch" };
    }
}

export async function getBranches() {
    try {
        return await prisma.branch.findMany({
            orderBy: { createdAt: 'desc' },
            include: { _count: { select: { users: true } } }
        });
    } catch (error) {
        console.error("Failed to fetch branches:", error);
        return [];
    }
}

export async function toggleBranchStatus(id: string, currentStatus: string) {
    try {
        const newStatus = currentStatus === "OPEN" ? "CLOSED" : "OPEN";
        await prisma.branch.update({
            where: { id },
            data: { status: newStatus }
        });
        revalidatePath("/admin/branches");
        return { success: true };
    } catch (error) {
        console.error("Failed to toggle branch status:", error);
        return { success: false, error: "Failed to update branch status" };
    }
}

export async function getTicket(id: string) {
    try {
        const ticket = await prisma.repairTicket.findUnique({
            where: { id },
            include: {
                customer: true,
                product: true,
                logs: {
                    orderBy: { timestamp: 'desc' }
                }
            }
        });
        return ticket;
    } catch (error) {
        console.error("Failed to fetch ticket:", error);
        return null;
    }
}

export async function updateTicketStatus(ticketId: string, status: string, notes?: string, additionalData?: any) {
    try {
        await prisma.repairTicket.update({
            where: { id: ticketId },
            data: {
                status,
                ...additionalData,
                logs: {
                    create: {
                        status,
                        updatedBy: "System", // Replace with actual user if Auth available
                        notes
                    }
                }
            }
        });
        revalidatePath("/cs");
        revalidatePath("/gr");
        revalidatePath("/vendor");
        return { success: true };
    } catch (error) {
        console.error("Failed to update ticket status:", error);
        return { success: false, error: "Database update failed" };
    }
}

export async function submitQuotation(ticketId: string, partsCost: number, laborCost: number) {
    try {
        await prisma.repairTicket.update({
            where: { id: ticketId },
            data: {
                status: RepairStatus.ST6_BRANCH_WAIT_QUOTATION,
                quotationPartsCost: partsCost,
                quotationLaborCost: laborCost,
                logs: {
                    create: {
                        status: RepairStatus.ST6_BRANCH_WAIT_QUOTATION,
                        updatedBy: "Vendor",
                        notes: `Quotation Submitted: Parts ${partsCost}, Labor ${laborCost}`
                    }
                }
            }
        });
        revalidatePath("/vendor");
        revalidatePath("/cs");
        return { success: true };
    } catch (error) {
        console.error("Failed to submit quotation:", error);
        return { success: false, error: "Database update failed" };
    }
}

// Vendor Management Actions

export async function customerApproveQuotation(ticketId: string, paymentAmount: number, paymentMethod: string, paymentProofRef: string) {
    try {
        await prisma.repairTicket.update({
            where: { id: ticketId },
            data: {
                status: RepairStatus.ST9_VENDOR_NOTIFIED,
                customerDecision: "APPROVED",
                paymentAmount,
                paymentMethod,
                paymentProofRef,
                vendorNotifiedAt: new Date(),
                logs: {
                    create: {
                        status: RepairStatus.ST9_VENDOR_NOTIFIED,
                        updatedBy: "CS",
                        notes: `Customer approved. Payment: ${paymentMethod} ${paymentAmount}`
                    }
                }
            }
        });
        revalidatePath("/cs");
        revalidatePath("/vendor");
        return { success: true };
    } catch (error) {
        console.error("Failed to approve quotation:", error);
        return { success: false, error: "Database update failed" };
    }
}

export async function customerRejectQuotation(ticketId: string) {
    try {
        await prisma.repairTicket.update({
            where: { id: ticketId },
            data: {
                status: RepairStatus.ST10_RETURN_UNREPAIRED,
                customerDecision: "REJECTED",
                logs: {
                    create: {
                        status: RepairStatus.ST10_RETURN_UNREPAIRED,
                        updatedBy: "CS",
                        notes: "Customer rejected repair cost."
                    }
                }
            }
        });
        revalidatePath("/cs");
        revalidatePath("/vendor");
        return { success: true };
    } catch (error) {
        console.error("Failed to reject quotation:", error);
        return { success: false, error: "Database update failed" };
    }
}

export async function createVendor(formData: FormData) {
    const name = formData.get("name") as string;
    const code = formData.get("code") as string;
    const contactName = formData.get("contactName") as string;
    const phone = formData.get("phone") as string;
    const address = formData.get("address") as string;

    if (!name || !code) {
        return { success: false, error: "Name and Code are required" };
    }

    try {
        await prisma.vendor.create({
            data: {
                name,
                code,
                contactName,
                phone,
                address,
                status: "ACTIVE"
            }
        });
        revalidatePath("/admin/vendors");
        return { success: true };
    } catch (error) {
        console.error("Failed to create vendor:", error);
        return { success: false, error: "Failed to create vendor" };
    }
}

export async function getVendors() {
    try {
        return await prisma.vendor.findMany({
            orderBy: { createdAt: 'desc' },
            include: { _count: { select: { users: true, tickets: true } } }
        });
    } catch (error) {
        console.error("Failed to fetch vendors:", error);
        return [];
    }
}

export async function getVendor(id: string) {
    try {
        return await prisma.vendor.findUnique({
            where: { id }
        });
    } catch (error) {
        console.error("Failed to fetch vendor:", error);
        return null;
    }
}

export async function updateVendor(id: string, formData: FormData) {
    const name = formData.get("name") as string;
    const code = formData.get("code") as string;
    const contactName = formData.get("contactName") as string;
    const phone = formData.get("phone") as string;
    const address = formData.get("address") as string;
    const status = formData.get("status") as string;

    try {
        await prisma.vendor.update({
            where: { id },
            data: {
                name,
                code,
                contactName,
                phone,
                address,
                status
            }
        });
        revalidatePath("/admin/vendors");
        return { success: true };
    } catch (error) {
        console.error("Failed to update vendor:", error);
        return { success: false, error: "Failed to update vendor" };
    }
}

export async function deleteVendor(id: string) {
    try {
        await prisma.vendor.delete({
            where: { id }
        });
        revalidatePath("/admin/vendors");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete vendor:", error);
        return { success: false, error: "Failed to delete vendor" };
    }
}
