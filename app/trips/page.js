import Link from "next/link";
import Image from "next/image";
import { trips } from "./data";

export default function Trips() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-blue-800 text-center mb-8">
        Top Budget-Friendly Destinations in India
      </h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {trips.map((trip) => (
          <div key={trip.slug} className="bg-white rounded-lg shadow-md overflow-hidden">
            <Image
              src={trip.image}
              alt={trip.name}
              width={400}
              height={260}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 space-y-3">
              <div>
                <h2 className="text-xl font-semibold text-blue-700">{trip.name}</h2>
                <p className="text-sm text-gray-500">{trip.tagline}</p>
              </div>
              <p className="text-gray-600 line-clamp-3">{trip.description}</p>
              <div>
                <h3 className="font-medium text-blue-600">Top things to do</h3>
                <ul className="list-disc list-inside text-gray-700 text-sm">
                  {trip.thingsToDo.slice(0, 3).map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">{trip.avgDailyCost}</span>
                <Link
                  href={`/trips/${trip.slug}`}
                  className="text-blue-600 hover:text-blue-800 font-semibold"
                >
                  View details →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

