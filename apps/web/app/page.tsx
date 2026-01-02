import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function Home() {
  // Simulator: Fetching data for Rajkot
  const domain = 'aarogyasevarajkot.in';

  const city = await prisma.city.findFirst({
    where: { domain },
  });

  const labs = city
    ? await prisma.lab.findMany({
      where: { cityId: city.id },
      include: { tests: true },
    })
    : [];

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">AarogyaSeva {city?.name}</h1>
          <button className="bg-green-500 px-4 py-2 rounded-full font-semibold text-sm">
            Call Now
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-blue-100 p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Book Lab Tests in {city?.name || 'Rajkot'}
        </h2>
        <p className="text-gray-600 mb-4">Free Home Sample Collection</p>
        <div className="flex gap-2 justify-center">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium">
            Upload Prescription
          </button>
        </div>
      </section>

      {/* Labs List */}
      <section className="container mx-auto p-4">
        <h3 className="text-lg font-bold mb-4 text-gray-800">Top Laboratories</h3>

        {labs.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No labs found. Database might be empty.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {labs.map((lab) => (
              <div key={lab.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg text-gray-900">{lab.name}</h4>
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">
                    {lab.rating} ★
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-3">{lab.address}</p>

                <div className="space-y-2 mb-4">
                  {lab.tests.slice(0, 3).map((test) => (
                    <div key={test.id} className="flex justify-between text-sm border-b border-dashed border-gray-100 pb-1">
                      <span>{test.name}</span>
                      <span className="font-semibold">₹{test.price}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
