import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Create Main City: Rajkot
    const rajkot = await prisma.city.upsert({
        where: { slug: 'rajkot' },
        update: {},
        create: {
            name: 'Rajkot',
            slug: 'rajkot',
            domain: 'aarogyasevarajkot.in',
        },
    });

    console.log('City Created:', rajkot.name);

    // Create Sample Lab 1
    const lab1 = await prisma.lab.create({
        data: {
            cityId: rajkot.id,
            name: 'Shivam Pathology Laboratory',
            slug: 'shivam-pathology-rajkot',
            address: '150 Feet Ring Road, Near Nana Mava Circle, Rajkot',
            rating: 4.8,
            features: 'Home Collection, Online Reports, Certified',
            contactNumber: '+919876543210',
            tests: {
                create: [
                    { name: 'Full Body Checkup', price: 1200, category: 'Package' },
                    { name: 'CBC (Complete Blood Count)', price: 150, category: 'Blood' },
                    { name: 'Lipid Profile', price: 400, category: 'Blood' },
                    { name: 'Diabetes Screen (HbA1c)', price: 300, category: 'Blood' },
                ],
            },
        },
    });

    // Create Sample Lab 2
    const lab2 = await prisma.lab.create({
        data: {
            cityId: rajkot.id,
            name: 'Care Diagnostics & Imaging',
            slug: 'care-diagnostics-rajkot',
            address: 'Kalavad Road, Opp. Kotecha Chowk, Rajkot',
            rating: 4.5,
            features: '24x7 Open, Digital X-Ray, Home Collection',
            contactNumber: '+919988776655',
            tests: {
                create: [
                    { name: 'Vitamin B12', price: 600, category: 'Vitamin' },
                    { name: 'Thyroid Profile', price: 350, category: 'Hormone' },
                    { name: 'Dengue Profile', price: 800, category: 'Fever' },
                ],
            },
        },
    });

    console.log('Labs Created:', lab1.name, lab2.name);
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
