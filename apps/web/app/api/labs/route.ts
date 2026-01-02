import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
    // In a real multi-tenant app, we would derive city from the domain
    // For now, we default to Rajkot for the demo
    const domain = 'aarogyasevarajkot.in';

    try {
        const city = await prisma.city.findFirst({
            where: { domain },
        });

        if (!city) {
            return NextResponse.json({ error: 'City not found' }, { status: 404 });
        }

        const labs = await prisma.lab.findMany({
            where: { cityId: city.id },
            include: {
                tests: true,
            },
        });

        return NextResponse.json({ labs });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
