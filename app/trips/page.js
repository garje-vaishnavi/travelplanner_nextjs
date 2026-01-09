import Image from 'next/image';

export default function Trips() {
  const destinations = [
    {
      name: 'Rishikesh, Uttarakhand',
      description: `Known as the "Yoga Capital of the World" and an adventure hub, Rishikesh offers a serene environment with plenty of budget-friendly ashrams and hostels starting as low as ₹300 per night.`,
      thingsToDo: [
        'Enjoy river rafting',
        'Attend the mesmerizing Ganga Aarti ceremony (free)',
        'Walk across Laxman Jhula and Ram Jhula',
        'Trek to waterfalls',
      ],
      image: '/places/rishike.jpg',
    },
    {
      name: 'Hampi, Karnataka',
      description: `This UNESCO World Heritage site is a paradise for history buffs and backpackers, featuring stunning ancient ruins and boulder-strewn landscapes. Most major attractions have minimal entry fees.`,
      thingsToDo: [
        'Explore the Virupaksha and Vittala Temples',
        'Rent a bicycle to roam the ruins (around ₹100/day)',
        'Take river rides',
      ],
      image: '/places/hampi copy 2.jpg',
    },
    {
      name: 'Goa',
      description: `India's most popular beach destination can be surprisingly affordable if you opt for budget guesthouses, beach shacks, and local food, especially during the off-season.`,
      thingsToDo: [
        'Relax on beaches like Baga and Palolem',
        'Explore Portuguese colonial architecture',
        'Enjoy water sports',
        'Experience the vibrant nightlife',
      ],
      image: '/places/goa copy 2.jpg',
    },
    {
      name: 'Jaipur, Rajasthan',
      description: `The "Pink City" offers a royal experience without the hefty price tag. The city has affordable homestays, local transport, and economical Rajasthani thalis (meals).`,
      thingsToDo: [
        'Visit historic forts like Amber Fort and Nahargarh Fort',
        'Explore the Hawa Mahal and City Palace',
        'Shop in local bazaars like Bapu Bazaar',
        'Experience the local culture',
      ],
      image: '/places/jaipur copy 2.jpg',
    },
    {
      name: 'Varanasi, Uttar Pradesh',
      description: `One of the oldest living cities in the world, Varanasi offers a unique spiritual and cultural experience on a low budget. Hostels and street food are very cheap.`,
      thingsToDo: [
        'Take a sunrise boat ride on the Ganges',
        'Witness the powerful evening Ganga Aarti ceremony',
        'Wander through the ancient, narrow alleys',
      ],
      image: '/places/varansi.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-blue-800 text-center mb-8">Top Budget-Friendly Destinations in India</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map((destination, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
            <Image
              src={destination.image}
              alt={destination.name}
              width={400}
              height={300}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-blue-700 mb-2">{destination.name}</h2>
              <p className="text-gray-600 mb-4">{destination.description}</p>
              <h3 className="font-medium text-blue-600">Things to do:</h3>
              <ul className="list-disc list-inside text-gray-700">
                {destination.thingsToDo.map((activity, i) => (
                  <li key={i}>{activity}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}