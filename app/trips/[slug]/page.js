import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { trips } from "../data";

export function generateStaticParams() {
  return trips.map((trip) => ({ slug: trip.slug }));
}

export function generateMetadata({ params }) {
  const trip = trips.find((item) => item.slug === params.slug);
  if (!trip) {
    return { title: "Trip not found" };
  }

  return {
    title: `${trip.name} | Paradise Trips`,
    description: trip.tagline,
  };
}

export default function TripDetailPage({ params }) {
  const trip = trips.find((item) => item.slug === params.slug);

  if (!trip) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-wide text-blue-700">{trip.state}</p>
            <h1 className="text-3xl font-bold text-gray-900">{trip.name}</h1>
            <p className="text-gray-600">{trip.tagline}</p>
          </div>
          <Link href="/trips" className="text-blue-600 hover:text-blue-800 font-semibold">
            <- Back to trips
          </Link>
        </div>

        <div className="overflow-hidden rounded-lg shadow">
          <Image
            src={trip.image}
            alt={trip.name}
            width={1200}
            height={600}
            className="h-72 w-full object-cover md:h-96"
            priority
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900">Why go</h2>
              <p className="text-gray-700 leading-relaxed">{trip.description}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900">Things to do</h2>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {trip.thingsToDo.map((item) => (
                  <li key={item} className="flex items-start gap-2 rounded-md bg-white p-3 shadow-sm">
                    <span className="mt-1 h-2 w-2 rounded-full bg-blue-600" aria-hidden />
                    <span className="text-gray-800">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900">Travel tips</h2>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-md bg-white p-3 shadow-sm">
                  <p className="text-sm font-semibold text-gray-900">Best time</p>
                  <p className="text-gray-700">{trip.bestTime}</p>
                </div>
                <div className="rounded-md bg-white p-3 shadow-sm">
                  <p className="text-sm font-semibold text-gray-900">Budget snapshot</p>
                  <p className="text-gray-700">{trip.avgDailyCost}</p>
                </div>
                <div className="rounded-md bg-white p-3 shadow-sm">
                  <p className="text-sm font-semibold text-gray-900">Stay ideas</p>
                  <p className="text-gray-700">{trip.stayOptions.join(", ")}</p>
                </div>
                <div className="rounded-md bg-white p-3 shadow-sm">
                  <p className="text-sm font-semibold text-gray-900">Getting around</p>
                  <p className="text-gray-700">{trip.transport}</p>
                </div>
                <div className="rounded-md bg-white p-3 shadow-sm">
                  <p className="text-sm font-semibold text-gray-900">Local food</p>
                  <p className="text-gray-700">{trip.food}</p>
                </div>
                <div className="rounded-md bg-white p-3 shadow-sm">
                  <p className="text-sm font-semibold text-gray-900">Suggested duration</p>
                  <p className="text-gray-700">{trip.duration}</p>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-4">
            <div className="rounded-lg bg-white p-4 shadow">
              <h3 className="text-lg font-semibold text-gray-900">Quick facts</h3>
              <ul className="mt-3 space-y-2 text-gray-700">
                <li><span className="font-semibold">State:</span> {trip.state}</li>
                <li><span className="font-semibold">Daily budget:</span> {trip.avgDailyCost}</li>
                <li><span className="font-semibold">Best time:</span> {trip.bestTime}</li>
                <li><span className="font-semibold">Duration:</span> {trip.duration}</li>
              </ul>
            </div>

            <div className="rounded-lg bg-blue-50 p-4 shadow">
              <h3 className="text-lg font-semibold text-blue-800">Plan faster</h3>
              <p className="text-blue-900 text-sm">
                Save this trip and let the planner generate routes, stays, and budgets tailored to your dates.
              </p>
              <Link
                href="/planner"
                className="mt-3 inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Open planner
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
