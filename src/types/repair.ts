export enum RepairStatus {
    // --- CS Flow ---
    ST1_CS_INTAKE = "สร้างใบแจ้งซ่อมแล้ว",

    // --- GR Flow ---
    ST2_GR_RECEIVED = "GR รับสินค้าแล้ว",

    // --- DC Flow ---
    ST3_DC_RECEIVED = "DC รับสินค้าแล้ว",
    ST4_WAIT_VENDOR = "รอ Vendor มารับสินค้า",
    ST5_UNDER_REPAIR = "อยู่ระหว่างซ่อม",

    // --- Vendor Quotation Flow ---
    ST3_BRANCH_WAIT_VENDOR = "รอ Vendor รับสินค้า (สาขา)",
    ST5_DC_WAIT_VENDOR = "รอ Vendor รับสินค้า (DC)",
    ST6_BRANCH_WAIT_QUOTATION = "รอใบเสนอราคา (สาขา)",
    ST7_DC_WAIT_QUOTATION = "รอใบเสนอราคา (DC)",
    ST8_PENDING_APPROVAL = "รอลูกค้าอนุมัติใบเสนอราคา",
    ST9_VENDOR_NOTIFIED = "ลูกค้าอนุมัติแล้ว รอ Vendor ซ่อม",
    ST10_RETURN_UNREPAIRED = "ลูกค้าปฏิเสธ รอคืนสินค้า",
    ST11_WAIT_REPAIRED_RETURN = "รอรับสินค้าคืนจาก Vendor",
    ST12_READY_FOR_PICKUP = "ซ่อมเสร็จ พร้อมรับสินค้า",

    // --- Completion ---
    ST6_REPAIR_COMPLETE = "ซ่อมเสร็จแล้ว",
    ST7_CLOSED = "ลูกค้ารับสินค้าแล้ว",
    CANCELLED = "ใบแจ้งซ่อมถูกยกเลิก"
}

export enum UserRole {
    CS = "CS", // Customer Service
    GR = "GR", // Goods Receipt & Logistics
    DC = "DC", // Distribution Center
    VENDOR = "VENDOR",
    ADMIN = "ADMIN"
}

export interface Customer {
    id: string;
    name: string;
    phone: string;
    email?: string;
    address?: string;
}

export interface ProductDetails {
    model: string;
    serialNumber: string;
    purchaseDate?: Date;
    warrantyStatus: "IN_WARRANTY" | "OUT_OF_WARRANTY";
    issueDescription: string;
    images: string[]; // URLs
}

export interface StatusLog {
    id: string;
    ticketId: string;
    status: RepairStatus;
    timestamp: Date;
    updatedBy: string; // User ID or Name
    notes?: string;
}

export interface RepairTicket {
    id: string;
    ticketNumber: string; // Human readable, e.g., REP-2024-001
    customer: Customer;
    product: ProductDetails;
    currentStatus: RepairStatus;
    createdAt: Date;
    updatedAt: Date;
    channel: "DIRECT_VENDOR" | "VIA_DC";
    quotation?: {
        partsCost: number;
        laborCost: number;
        totalCost: number;
        currency: string;
        description: string;
        respondedAt?: Date;
    };
    logs: StatusLog[];
}
