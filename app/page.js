export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 brightness-150"
>
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Travel Planner App
      </h1>
      <p className="text-gray-700 text-lg mb-6">
        Plan your trips smartly with AI & Maps
      </p>

      <a
        href="/login"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Get Started
      </a>
    </div>
  );
}
