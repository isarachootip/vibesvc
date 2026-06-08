import { RepairStatus, RepairTicket, UserRole } from "@/types/repair";

export const MOCK_TICKETS: RepairTicket[] = [
    {
        id: "1",
        ticketNumber: "REP-2024-001",
        customer: {
            id: "c1",
            name: "John Doe",
            phone: "0812345678",
            email: "john@example.com"
        },
        product: {
            model: "SuperDrill X500",
            serialNumber: "SN-998877",
            warrantyStatus: "IN_WARRANTY",
            issueDescription: "Motor making strange noise and overheating.",
            images: ["/placeholder-drill.jpg"]
        },
        currentStatus: RepairStatus.ST1_CS_INTAKE,
        createdAt: new Date("2024-02-10T09:00:00"),
        updatedAt: new Date("2024-02-10T09:00:00"),
        channel: "VIA_DC",
        logs: [
            {
                id: "l1",
                ticketId: "1",
                status: RepairStatus.ST1_CS_INTAKE,
                timestamp: new Date("2024-02-10T09:00:00"),
                updatedBy: "CS-001",
                notes: "Customer dropped off item."
            }
        ]
    },
    {
        id: "2",
        ticketNumber: "REP-2024-002",
        customer: {
            id: "c2",
            name: "Jane Smith",
            phone: "0898765432"
        },
        product: {
            model: "Vacuum Pro 2000",
            serialNumber: "SN-112233",
            warrantyStatus: "OUT_OF_WARRANTY",
            issueDescription: "Not turning on.",
            images: []
        },
        currentStatus: RepairStatus.ST6_BRANCH_WAIT_QUOTATION,
        createdAt: new Date("2024-02-08T14:30:00"),
        updatedAt: new Date("2024-02-09T10:00:00"),
        channel: "DIRECT_VENDOR",
        logs: [
            {
                id: "l2",
                ticketId: "2",
                status: RepairStatus.ST1_CS_INTAKE,
                timestamp: new Date("2024-02-08T14:30:00"),
                updatedBy: "CS-001"
            },
            {
                id: "l3",
                ticketId: "2",
                status: RepairStatus.ST3_BRANCH_WAIT_VENDOR,
                timestamp: new Date("2024-02-08T16:00:00"),
                updatedBy: "GR-001"
            },
            {
                id: "l4",
                ticketId: "2",
                status: RepairStatus.ST6_BRANCH_WAIT_QUOTATION,
                timestamp: new Date("2024-02-09T10:00:00"),
                updatedBy: "VENDOR-001"
            }
        ]
    }
];
