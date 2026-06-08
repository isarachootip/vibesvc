export enum RepairStatus {
    ST1_CS_INTAKE = "ST1_CS_INTAKE", // ST = CS สาขาส่งซ่อม
    ST2_BRANCH_WAIT_DC = "ST2_BRANCH_WAIT_DC", // ST = สาขา รอ DC มารับสินค้า
    ST3_BRANCH_WAIT_VENDOR = "ST3_BRANCH_WAIT_VENDOR", // ST = สาขา รอ Vendor มารับสินค้า
    ST4_DC_RECEIVED = "ST4_DC_RECEIVED", // ST = DC มารับสินค้าจากสาขาแล้ว
    ST5_DC_WAIT_VENDOR = "ST5_DC_WAIT_VENDOR", // ST = DC รอ Vendor มารับสินค้า
    ST6_BRANCH_WAIT_QUOTATION = "ST6_BRANCH_WAIT_QUOTATION", // ST = สาขา รอ Vendor ตีราคา
    ST7_DC_WAIT_QUOTATION = "ST7_DC_WAIT_QUOTATION", // ST = DC รอ Vendor ตีราคา
    ST8_PENDING_APPROVAL = "ST8_PENDING_APPROVAL", // ST = สาขาขออนุมัติราคาจากลูกค้า
    ST9_VENDOR_NOTIFIED = "ST9_VENDOR_NOTIFIED", // ST = สาขาแจ้งผลการอนุมัติ Vendor
    ST10_RETURN_UNREPAIRED = "ST10_RETURN_UNREPAIRED", // ST = สาขารอ Vendor ส่งคืนสินค้า (ไม่อนุมัติซ่อม)
    ST11_WAIT_REPAIRED_RETURN = "ST11_WAIT_REPAIRED_RETURN", // ST = สาขารอ Vendor ส่งคืนสินค้าซ่อมเสร็จ
    ST12_READY_FOR_PICKUP = "ST12_READY_FOR_PICKUP", // ST = สาขารอลูกค้ารับสินค้าคืน
    ST13_CLOSED = "ST13_CLOSED", // ST = Closed (ลูกค้ารับสินค้าคืนแล้ว)
    CANCELLED = "CANCELLED"
}

export enum UserRole {
    CS = "CS", // Customer Service
    GR = "GR", // Goods Receipt & Logistics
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
