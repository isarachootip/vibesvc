import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log("Seeding master data...");

    // 1. Define Product Types and their English/Thai names and SLA rules
    const productTypes = [
        { nameEn: "Utensils & Gadgets", nameTh: "อุปกรณ์เครื่องครัว", slaInWarranty: 15, slaOutWarranty: 30 },
        { nameEn: "Counter Doors", nameTh: "บานซิงค์/เคาน์เตอร์", slaInWarranty: 15, slaOutWarranty: 30 },
        { nameEn: "Door/Frame", nameTh: "ประตูและวงกบ", slaInWarranty: 20, slaOutWarranty: 45 },
        { nameEn: "Camping", nameTh: "อุปกรณ์แคมปิ้ง", slaInWarranty: 15, slaOutWarranty: 30 },
        { nameEn: "Premium with purchase", nameTh: "สินค้าพรีเมียม", slaInWarranty: 7, slaOutWarranty: 15 },
        { nameEn: "Pillow/Bolster", nameTh: "หมอนหนุน/หมอนข้าง", slaInWarranty: 7, slaOutWarranty: 15 },
        { nameEn: "Air conditioning – Wall Type Fixed Speed", nameTh: "เครื่องปรับอากาศติดผนัง Fixed Speed", slaInWarranty: 30, slaOutWarranty: 60 },
        { nameEn: "Power Tools", nameTh: "เครื่องมือไฟฟ้า", slaInWarranty: 15, slaOutWarranty: 30 },
        { nameEn: "Fanlamp", nameTh: "พัดลมโคมไฟ", slaInWarranty: 20, slaOutWarranty: 45 },
        { nameEn: "Air Care", nameTh: "ผลิตภัณฑ์ดูแลอากาศ", slaInWarranty: 15, slaOutWarranty: 30 },
        { nameEn: "Oven/Free-Standing", nameTh: "เตาอบ/เตาตั้งพื้น", slaInWarranty: 30, slaOutWarranty: 60 },
        { nameEn: "Basin", nameTh: "อ่างล้างหน้า", slaInWarranty: 15, slaOutWarranty: 30 },
        { nameEn: "Coating paint", nameTh: "สีและเคมีภัณฑ์", slaInWarranty: 15, slaOutWarranty: 30 },
        { nameEn: "Car Accessories", nameTh: "อุปกรณ์ประดับยนต์", slaInWarranty: 15, slaOutWarranty: 30 }
    ];

    const typeMap = new Map<string, string>();

    for (const pt of productTypes) {
        const created = await prisma.productType.upsert({
            where: { id: pt.nameEn }, // Using En Name as ID for simplicity in seeding
            update: {
                nameTh: pt.nameTh,
                nameEn: pt.nameEn,
                slaInWarrantyDays: pt.slaInWarranty,
                slaOutWarrantyDays: pt.slaOutWarranty
            },
            create: {
                id: pt.nameEn,
                nameTh: pt.nameTh,
                nameEn: pt.nameEn,
                slaInWarrantyDays: pt.slaInWarranty,
                slaOutWarrantyDays: pt.slaOutWarranty
            }
        });
        typeMap.set(pt.nameEn, created.id);
    }

    console.log(`Seeded ${productTypes.length} Product Types.`);

    // 2. Define Brands and map to their Product Types
    const brands = [
        { name: "KASSA HOME", typeEn: "Utensils & Gadgets" },
        { name: "CHAMPION", typeEn: "Utensils & Gadgets" },
        { name: "ECO DOOR", typeEn: "Door/Frame" },
        { name: "EQUINOX", typeEn: "Camping" },
        { name: "SAMSUNG", typeEn: "Oven/Free-Standing" },
        { name: "LOTUS", typeEn: "Pillow/Bolster" },
        { name: "SUPERMATEX", typeEn: "Pillow/Bolster" },
        { name: "CARRIER", typeEn: "Air conditioning – Wall Type Fixed Speed" },
        { name: "STARKE", typeEn: "Power Tools" },
        { name: "JUPITER", typeEn: "Fanlamp" },
        { name: "WIN FAVOUR", typeEn: "Fanlamp" },
        { name: "AMBIPUR", typeEn: "Air Care" },
        { name: "TEKA", typeEn: "Basin" },
        { name: "SCG", typeEn: "Coating paint" },
        { name: "LION SPEED", typeEn: "Car Accessories" }
    ];

    for (const brand of brands) {
        const typeId = typeMap.get(brand.typeEn);
        if (typeId) {
            await prisma.brand.upsert({
                where: { id: `${brand.name}-${typeId}` }, // Unique ID to prevent duplication
                update: {
                    name: brand.name,
                    productTypeId: typeId
                },
                create: {
                    id: `${brand.name}-${typeId}`,
                    name: brand.name,
                    productTypeId: typeId
                }
            });
        }
    }

    console.log(`Seeded ${brands.length} Brands.`);
    console.log("Master data seeding completed successfully.");
}

main()
    .catch((e) => {
        console.error("Error seeding master data:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
