import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding dummy data...');

    // 1. Create or Find City
    const city = await prisma.city.upsert({
        where: { slug: 'rajkot' },
        update: {
            domain: 'aarogyasevarajkot.in',
        },
        create: {
            name: 'Rajkot',
            slug: 'rajkot',
            domain: 'aarogyasevarajkot.in',
            isActive: true,
        },
    });
    console.log('City Rajkot ready:', city.id);

    // 2. Create Dummy Lab
    // Using a unique slug to avoid conflicts if run multiple times
    const uniqueSlug = 'shivam-pathology-' + Date.now();

    const lab = await prisma.lab.create({
        data: {
            cityId: city.id,
            name: 'Shivam Pathology',
            slug: uniqueSlug,
            address: '150ft Ring Road, Near Indira Circle, Rajkot',
            rating: 4.8,
            image: 'https://placehold.co/600x400/png',
            features: 'Home Collection, NABL Certified, 24/7 Open',
            contactNumber: '+91 98765 43210',
            tests: {
                create: [
                    {
                        name: 'Complete Blood Count (CBC)',
                        price: 500,
                        discountPrice: 350,
                        category: 'blood',
                        description: 'Includes Hemoglobin, RBC, WBC, Platelets, etc.',
                    },
                    {
                        name: 'Lipid Profile',
                        price: 1200,
                        discountPrice: 999,
                        category: 'blood',
                        description: 'Check Cholesterol, HDL, LDL, Triglycerides.',
                    },
                    {
                        name: 'Diabetes Screen (HbA1c)',
                        price: 800,
                        discountPrice: 600,
                        category: 'blood',
                        description: '3 months average blood sugar level.',
                    }
                ]
            }
        },
    });

    console.log('====================================');
    console.log('Dummy Lab created successfully!');
    console.log('Lab Name:', lab.name);
    console.log('Lab Slug:', lab.slug);
    console.log('Lab ID:', lab.id);
    console.log('====================================');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
