"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  Calendar, 
  Users, 
  Wallet, 
  Plane, 
  Hotel, 
  UtensilsCrossed,
  Luggage,
  Star,
  Globe,
  Heart,
  Shield,
  Sparkles,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  X,
  Search,
  Filter,
  Clock,
  TrendingDown,
  Sun,
  Moon,
  Cloud,
  Wind,
  Thermometer,
  Navigation,
  Briefcase,
  Umbrella,
  Camera,
  Music,
  BookOpen,
  Coffee,
  Wine,
  Bike,
  Ship,
  Car,
  Train
} from "lucide-react";

// API Service Functions
const travelAPI = {
  fetchPopularDestinations: async () => {
    // Simulated API call
    return [
      { 
        id: 1, 
        name: "Bali", 
        type: "🏝️ Tropical", 
        bestFor: "Honeymoon", 
        rating: 4.8, 
        price: "₹45,000", 
        image: "/destinations/bali.jpg",
        tags: ["Beach", "Luxury", "Romantic"],
        climate: { temp: "28°C", season: "Dry" }
      },
      { 
        id: 2, 
        name: "Switzerland", 
        type: "🏔️ Alpine", 
        bestFor: "Adventure", 
        rating: 4.9, 
        price: "₹85,000", 
        image: "/destinations/swiss.jpg",
        tags: ["Mountains", "Skiing", "Adventure"],
        climate: { temp: "15°C", season: "Winter" }
      },
      { 
        id: 3, 
        name: "Japan", 
        type: "🏯 Cultural", 
        bestFor: "Food & Culture", 
        rating: 4.7, 
        price: "₹65,000", 
        image: "/destinations/japan.jpg",
        tags: ["Culture", "Food", "History"],
        climate: { temp: "22°C", season: "Spring" }
      },
      { 
        id: 4, 
        name: "Maldives", 
        type: "🌊 Luxury", 
        bestFor: "Relaxation", 
        rating: 4.9, 
        price: "₹95,000", 
        image: "/destinations/maldives.jpg",
        tags: ["Luxury", "Beach", "Relaxation"],
        climate: { temp: "30°C", season: "Sunny" }
      },
    ];
  },

  fetchWeather: async (city) => {
    // Simulated weather API
    const weatherData = {
      "Bali": { temp: "28°C", condition: "Sunny", icon: "☀️" },
      "Switzerland": { temp: "15°C", condition: "Snowy", icon: "❄️" },
      "Japan": { temp: "22°C", condition: "Cloudy", icon: "⛅" },
      "Maldives": { temp: "30°C", condition: "Sunny", icon: "☀️" },
      "New York": { temp: "18°C", condition: "Partly Cloudy", icon: "⛅" },
      "London": { temp: "12°C", condition: "Rainy", icon: "🌧️" },
      "Dubai": { temp: "35°C", condition: "Sunny", icon: "☀️" },
      "Singapore": { temp: "27°C", condition: "Humid", icon: "🌤️" }
    };
    return weatherData[city] || { temp: "25°C", condition: "Mild", icon: "🌤️" };
  },

  fetchRecommendations: async (preferences) => {
    // Simulated recommendation engine
    return [
      { id: 1, name: "Personalized Itinerary", icon: "📅", description: "Custom daily schedule" },
      { id: 2, name: "Local Experiences", icon: "🎭", description: "Authentic cultural activities" },
      { id: 3, name: "Food Tours", icon: "🍜", description: "Curated culinary experiences" },
      { id: 4, name: "Adventure Activities", icon: "🧗", description: "Thrilling outdoor adventures" }
    ];
  },

  fetchCurrencyRates: async () => {
    return {
      USD: 83.5,
      EUR: 89.2,
      GBP: 105.8,
      JPY: 0.56,
      AED: 22.7
    };
  },

  calculateTripCost: async (data) => {
    // Simulated cost calculation
    const baseCost = 50000;
    const travelerCost = data.travelers * 15000;
    const luxuryMultiplier = data.travelStyle === "luxury" ? 1.5 : 1;
    const accommodationCost = data.accommodation === "resort" ? 20000 : 10000;
    
    return {
      estimatedCost: Math.round((baseCost + travelerCost + accommodationCost) * luxuryMultiplier),
      breakdown: {
        flights: 20000,
        accommodation: accommodationCost,
        activities: 15000,
        food: 10000,
        transportation: 5000
      }
    };
  }
};

export default function Planner() {
  // Main Form States
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [budget, setBudget] = useState("");
  const [travelStyle, setTravelStyle] = useState("relaxation");
  const [accommodation, setAccommodation] = useState("hotel");
  const [mealPreference, setMealPreference] = useState("mixed");
  const [specialRequests, setSpecialRequests] = useState("");

  // Dynamic Data States
  const [popularDestinations, setPopularDestinations] = useState([]);
  const [weatherInfo, setWeatherInfo] = useState({});
  const [recommendations, setRecommendations] = useState([]);
  const [currencyRates, setCurrencyRates] = useState({});
  const [tripCost, setTripCost] = useState(null);
  const [savedTrips, setSavedTrips] = useState([]);
  
  // UI States
  const [isLoading, setIsLoading] = useState(false);
  const [showCostBreakdown, setShowCostBreakdown] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(true);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [favoriteDestinations, setFavoriteDestinations] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [exchangeAmount, setExchangeAmount] = useState(10000);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [showCurrencyConverter, setShowCurrencyConverter] = useState(false);
  const [tripDuration, setTripDuration] = useState(0);

  // Travel Styles Data
  const travelStyles = [
    { id: "adventure", label: "Adventure", icon: "🧗‍♂️", color: "from-green-500 to-emerald-500", activities: ["Hiking", "Scuba Diving", "Skiing"] },
    { id: "relaxation", label: "Relaxation", icon: "😌", color: "from-blue-500 to-cyan-500", activities: ["Spa", "Beach", "Yoga"] },
    { id: "cultural", label: "Cultural", icon: "🏛️", color: "from-purple-500 to-pink-500", activities: ["Museums", "Temples", "Local Markets"] },
    { id: "luxury", label: "Luxury", icon: "💎", color: "from-yellow-500 to-orange-500", activities: ["5-Star Hotels", "Fine Dining", "Private Tours"] },
  ];

  // Accommodation Types
  const accommodationTypes = [
    { id: "hotel", label: "Hotel", emoji: "🏨", priceRange: "₹3,000-10,000/night" },
    { id: "villa", label: "Villa", emoji: "🏡", priceRange: "₹8,000-25,000/night" },
    { id: "hostel", label: "Hostel", emoji: "🏠", priceRange: "₹500-2,000/night" },
    { id: "resort", label: "Resort", emoji: "🌴", priceRange: "₹12,000-40,000/night" },
  ];

  // Meal Preferences
  const mealPreferences = [
    { id: "veg", label: "Vegetarian", icon: "🥦", color: "from-green-500 to-emerald-500" },
    { id: "nonveg", label: "Non-Vegetarian", icon: "🍗", color: "from-red-500 to-orange-500" },
    { id: "mixed", label: "Mixed", icon: "🍽️", color: "from-purple-500 to-pink-500" },
    { id: "special", label: "Special Diet", icon: "⚕️", color: "from-yellow-500 to-amber-500" },
  ];

  // Transportation Options
  const transportationOptions = [
    { id: "flight", label: "Flight", icon: <Plane className="w-5 h-5" />, speed: "Fastest" },
    { id: "train", label: "Train", icon: <Train className="w-5 h-5" />, speed: "Comfortable" },
    { id: "car", label: "Car", icon: <Car className="w-5 h-5" />, speed: "Flexible" },
    { id: "cruise", label: "Cruise", icon: <Ship className="w-5 h-5" />, speed: "Luxury" },
  ];

  // Load dynamic data on component mount
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        // Fetch all data in parallel
        const [destinations, rates] = await Promise.all([
          travelAPI.fetchPopularDestinations(),
          travelAPI.fetchCurrencyRates()
        ]);
        
        setPopularDestinations(destinations);
        setFilteredDestinations(destinations);
        setCurrencyRates(rates);
        
        // Fetch weather for default destination
        if (destinations.length > 0) {
          const weather = await travelAPI.fetchWeather(destinations[0].name);
          setWeatherInfo(prev => ({ ...prev, [destinations[0].name]: weather }));
        }
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
    
    // Update current time every minute
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    
    // Load saved trips from localStorage
    const saved = localStorage.getItem("savedTrips");
    if (saved) setSavedTrips(JSON.parse(saved));
    
    // Load favorites from localStorage
    const favorites = localStorage.getItem("favoriteDestinations");
    if (favorites) setFavoriteDestinations(JSON.parse(favorites));
    
    return () => clearInterval(timer);
  }, []);

  // Calculate trip duration when dates change
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setTripDuration(diffDays);
    }
  }, [startDate, endDate]);

  // Filter destinations based on search
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredDestinations(popularDestinations);
    } else {
      const filtered = popularDestinations.filter(dest =>
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        dest.bestFor.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredDestinations(filtered);
    }
  }, [searchQuery, popularDestinations]);

  // Calculate currency conversion
  useEffect(() => {
    if (currencyRates[selectedCurrency]) {
      setConvertedAmount(exchangeAmount * currencyRates[selectedCurrency]);
    }
  }, [exchangeAmount, selectedCurrency, currencyRates]);

  // Fetch weather for selected destination
  const fetchDestinationWeather = async (city) => {
    if (!weatherInfo[city]) {
      const weather = await travelAPI.fetchWeather(city);
      setWeatherInfo(prev => ({ ...prev, [city]: weather }));
    }
  };

  // Calculate estimated trip cost
  const calculateCost = async () => {
    const costData = await travelAPI.calculateTripCost({
      fromCity,
      toCity,
      startDate,
      endDate,
      travelers,
      travelStyle,
      accommodation,
      mealPreference,
      budget
    });
    setTripCost(costData);
    setShowCostBreakdown(true);
  };

  // Fetch personalized recommendations
  const fetchRecommendations = async () => {
    const recs = await travelAPI.fetchRecommendations({
      travelStyle,
      budget,
      travelers
    });
    setRecommendations(recs);
  };

  // Handle search form submission
  const handleSearch = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await Promise.all([
        fetchDestinationWeather(toCity),
        calculateCost(),
        fetchRecommendations()
      ]);
    } catch (error) {
      console.error("Error in search:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle destination selection
  const handleDestinationSelect = async (destination) => {
    setSelectedDestination(destination);
    setToCity(destination.name);
    await fetchDestinationWeather(destination.name);
  };

  // Toggle favorite destination
  const toggleFavorite = (destinationId) => {
    setFavoriteDestinations(prev => {
      const newFavorites = prev.includes(destinationId)
        ? prev.filter(id => id !== destinationId)
        : [...prev, destinationId];
      
      localStorage.setItem("favoriteDestinations", JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  // Save trip to localStorage
  const saveTrip = () => {
    const newTrip = {
      id: Date.now(),
      fromCity,
      toCity,
      startDate,
      endDate,
      travelers,
      budget,
      travelStyle,
      accommodation,
      mealPreference,
      specialRequests,
      createdAt: new Date().toISOString()
    };
    
    const updatedTrips = [newTrip, ...savedTrips.slice(0, 4)];
    setSavedTrips(updatedTrips);
    localStorage.setItem("savedTrips", JSON.stringify(updatedTrips));
    
    // Show success notification
    alert("Trip saved successfully!");
  };

  // Clear all form fields
  const clearForm = () => {
    setFromCity("");
    setToCity("");
    setStartDate("");
    setEndDate("");
    setTravelers(1);
    setBudget("");
    setTravelStyle("relaxation");
    setAccommodation("hotel");
    setMealPreference("mixed");
    setSpecialRequests("");
    setTripCost(null);
    setSelectedDestination(null);
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get current travel style details
  const currentTravelStyle = travelStyles.find(style => style.id === travelStyle);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50">
      
      {/* Dynamic 3D Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 50, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className={`absolute w-${16 + i * 2} h-${16 + i * 2} rounded-full bg-gradient-to-r from-blue-${200 + i * 20}/20 to-cyan-${200 + i * 20}/20 backdrop-blur-sm border border-blue-300/30 shadow-xl`}
            style={{
              left: `${10 + i * 10}%`,
              top: `${20 + i * 8}%`,
            }}
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
        
        {/* Header with Real-time Info */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="bg-gradient-to-r from-blue-500 to-cyan-400 p-3 rounded-2xl shadow-lg">
              <Plane className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Paradise Travel Planner</h1>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{savedTrips.length} Saved Trips</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Currency Converter */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-white/50 shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="font-medium">₹</span>
                <input
                  type="number"
                  value={exchangeAmount}
                  onChange={(e) => setExchangeAmount(Number(e.target.value))}
                  className="w-24 px-2 py-1 border rounded-lg"
                  min="1"
                />
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <div className="flex items-center gap-2">
                <select
                  value={selectedCurrency}
                  onChange={(e) => setSelectedCurrency(e.target.value)}
                  className="px-2 py-1 border rounded-lg"
                >
                  {Object.keys(currencyRates).map(curr => (
                    <option key={curr} value={curr}>{curr}</option>
                  ))}
                </select>
                <span className="font-bold">{convertedAmount.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar - Quick Actions & Info */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Saved Trips */}
            {savedTrips.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50"
              >
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-500" />
                  Recent Trips
                </h3>
                <div className="space-y-3">
                  {savedTrips.slice(0, 3).map(trip => (
                    <div key={trip.id} className="p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium text-gray-800">{trip.toCity}</div>
                          <div className="text-sm text-gray-600">{formatDate(trip.startDate)}</div>
                        </div>
                        <div className="text-blue-600 font-bold">₹{trip.budget}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Weather Widget */}
            {selectedDestination && weatherInfo[selectedDestination.name] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl p-6 rounded-3xl border border-white/30"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-800">Weather in {selectedDestination.name}</h3>
                  <Thermometer className="w-5 h-5 text-orange-500" />
                </div>
                <div className="text-center">
                  <div className="text-5xl mb-2">{weatherInfo[selectedDestination.name].icon}</div>
                  <div className="text-3xl font-bold text-gray-800">{weatherInfo[selectedDestination.name].temp}</div>
                  <div className="text-gray-600">{weatherInfo[selectedDestination.name].condition}</div>
                </div>
              </motion.div>
            )}

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={calculateCost}
                  className="p-3 bg-blue-100 hover:bg-blue-200 rounded-xl transition-colors flex flex-col items-center"
                >
                  <Wallet className="w-5 h-5 text-blue-600 mb-1" />
                  <span className="text-sm font-medium">Estimate Cost</span>
                </button>
                <button
                  onClick={saveTrip}
                  className="p-3 bg-green-100 hover:bg-green-200 rounded-xl transition-colors flex flex-col items-center"
                >
                  <BookOpen className="w-5 h-5 text-green-600 mb-1" />
                  <span className="text-sm font-medium">Save Trip</span>
                </button>
                <button
                  onClick={clearForm}
                  className="p-3 bg-red-100 hover:bg-red-200 rounded-xl transition-colors flex flex-col items-center"
                >
                  <X className="w-5 h-5 text-red-600 mb-1" />
                  <span className="text-sm font-medium">Clear All</span>
                </button>
                <button
                  onClick={() => setShowCurrencyConverter(!showCurrencyConverter)}
                  className="p-3 bg-purple-100 hover:bg-purple-200 rounded-xl transition-colors flex flex-col items-center"
                >
                  <TrendingUp className="w-5 h-5 text-purple-600 mb-1" />
                  <span className="text-sm font-medium">Currency</span>
                </button>
              </div>
            </motion.div>

            {/* Trip Duration Calculator */}
            {tripDuration > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-xl p-6 rounded-3xl border border-white/30"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-800">Trip Duration</h3>
                  <Clock className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-800">{tripDuration}</div>
                  <div className="text-gray-600">Days</div>
                  <div className="mt-2 text-sm text-gray-500">
                    {formatDate(startDate)} → {formatDate(endDate)}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            
            {/* Search Bar for Destinations */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search destinations, activities, or interests..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/50 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </motion.div>

            {/* Main Planning Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-white/90 via-white/80 to-white/90 backdrop-blur-xl p-8 rounded-4xl shadow-2xl border border-white/50 mb-8"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                    Plan Your Trip
                  </h2>
                  <p className="text-gray-600">Customize every detail of your journey</p>
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">{filteredDestinations.length} destinations available</span>
                </div>
              </div>

              <form onSubmit={handleSearch} className="space-y-8">
                
                {/* Basic Information Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      label: "Departure City",
                      value: fromCity,
                      onChange: setFromCity,
                      placeholder: "Where are you traveling from?",
                      icon: <MapPin className="w-5 h-5 text-blue-600" />,
                      color: "blue"
                    },
                    {
                      label: "Destination",
                      value: toCity,
                      onChange: setToCity,
                      placeholder: "Where do you want to go?",
                      icon: <MapPin className="w-5 h-5 text-purple-600" />,
                      color: "purple"
                    }
                  ].map((field, idx) => (
                    <div key={idx} className="group">
                      <label className="text-gray-700 font-semibold mb-2 flex items-center gap-2">
                        <div className={`w-10 h-10 bg-gradient-to-r from-${field.color}-100 to-${field.color}-50 rounded-xl flex items-center justify-center`}>
                          {field.icon}
                        </div>
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full px-5 py-4 bg-gradient-to-r from-gray-50/50 to-white rounded-2xl border-2 border-gray-100 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                      />
                    </div>
                  ))}
                </div>

                {/* Travel Details Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[
                    {
                      label: "Departure",
                      value: startDate,
                      onChange: setStartDate,
                      type: "date",
                      icon: <Calendar className="w-5 h-5 text-green-600" />,
                      color: "green"
                    },
                    {
                      label: "Return",
                      value: endDate,
                      onChange: setEndDate,
                      type: "date",
                      icon: <Calendar className="w-5 h-5 text-orange-600" />,
                      color: "orange"
                    },
                    {
                      label: "Travelers",
                      value: travelers,
                      onChange: (val) => setTravelers(Number(val)),
                      type: "number",
                      icon: <Users className="w-5 h-5 text-indigo-600" />,
                      color: "indigo",
                      min: 1
                    },
                    {
                      label: "Budget (₹)",
                      value: budget,
                      onChange: setBudget,
                      type: "number",
                      icon: <Wallet className="w-5 h-5 text-yellow-600" />,
                      color: "yellow",
                      min: 0
                    }
                  ].map((field, idx) => (
                    <div key={idx} className="group">
                      <label className="text-gray-700 font-semibold mb-2 flex items-center gap-2">
                        <div className={`w-10 h-10 bg-gradient-to-r from-${field.color}-100 to-${field.color}-50 rounded-xl flex items-center justify-center`}>
                          {field.icon}
                        </div>
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.value)}
                        min={field.min}
                        className="w-full px-4 py-3 bg-gradient-to-r from-gray-50/50 to-white rounded-2xl border-2 border-gray-100 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300"
                      />
                    </div>
                  ))}
                </div>

                {/* Preferences Section */}
                <div className="space-y-6">
                  
                  {/* Travel Style */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-500" />
                      Travel Style & Activities
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {travelStyles.map(style => (
                        <motion.button
                          key={style.id}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          onClick={() => setTravelStyle(style.id)}
                          className={`p-4 rounded-2xl transition-all ${
                            travelStyle === style.id
                            ? `bg-gradient-to-r ${style.color} text-white shadow-lg`
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                          }`}
                        >
                          <div className="text-2xl mb-2">{style.icon}</div>
                          <div className="font-medium">{style.label}</div>
                          <div className="text-xs mt-1 opacity-75">
                            {style.activities.slice(0, 2).join(", ")}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Accommodation & Meals */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <Hotel className="w-5 h-5 text-blue-500" />
                        Accommodation
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {accommodationTypes.map(type => (
                          <motion.button
                            key={type.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="button"
                            onClick={() => setAccommodation(type.id)}
                            className={`p-3 rounded-xl transition-all ${
                              accommodation === type.id
                              ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                              : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                            }`}
                          >
                            <div className="text-2xl mb-1">{type.emoji}</div>
                            <div className="font-medium text-sm">{type.label}</div>
                            <div className="text-xs opacity-75">{type.priceRange}</div>
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <UtensilsCrossed className="w-5 h-5 text-orange-500" />
                        Meal Preferences
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {mealPreferences.map(meal => (
                          <motion.button
                            key={meal.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="button"
                            onClick={() => setMealPreference(meal.id)}
                            className={`p-3 rounded-xl transition-all ${
                              mealPreference === meal.id
                              ? `bg-gradient-to-r ${meal.color} text-white shadow-lg`
                              : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                            }`}
                          >
                            <div className="text-xl mb-1">{meal.icon}</div>
                            <div className="font-medium text-sm">{meal.label}</div>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Transportation */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Navigation className="w-5 h-5 text-green-500" />
                      Preferred Transportation
                    </h3>
                    <div className="grid grid-cols-4 gap-3">
                      {transportationOptions.map(option => (
                        <motion.button
                          key={option.id}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          className="p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors text-gray-700"
                        >
                          <div className="text-blue-600 mb-2">{option.icon}</div>
                          <div className="font-medium text-sm">{option.label}</div>
                          <div className="text-xs opacity-75">{option.speed}</div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="group">
                  <label className="text-gray-700 font-semibold mb-2 flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-100 to-rose-100 rounded-xl flex items-center justify-center">
                      <Luggage className="w-5 h-5 text-pink-600" />
                    </div>
                    Special Requests & Notes
                  </label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Any special requirements, dietary restrictions, accessibility needs, or specific activities you're interested in?"
                    className="w-full px-5 py-4 bg-gradient-to-r from-gray-50/50 to-white rounded-2xl border-2 border-gray-100 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300 min-h-[100px] resize-none"
                    rows="3"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-6 h-6" />
                        <span>Generate Smart Itinerary</span>
                        <Plane className="w-6 h-6 transform group-hover:translate-x-2 transition-transform duration-300" />
                      </>
                    )}
                  </motion.button>
                  
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={saveTrip}
                      className="px-6 py-5 border-2 border-green-200 text-green-600 font-semibold rounded-2xl hover:bg-green-50 transition-all duration-300"
                    >
                      Save Draft
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={clearForm}
                      className="px-6 py-5 border-2 border-red-200 text-red-600 font-semibold rounded-2xl hover:bg-red-50 transition-all duration-300"
                    >
                      Clear All
                    </motion.button>
                  </div>
                </div>
              </form>
            </motion.div>

            {/* Dynamic Content Sections */}
            <AnimatePresence>
              {/* Cost Breakdown */}
              {tripCost && showCostBreakdown && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 mb-8"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800">Cost Breakdown</h3>
                    <button
                      onClick={() => setShowCostBreakdown(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <div className="text-4xl font-bold text-gray-800 mb-2">
                        ₹{tripCost.estimatedCost.toLocaleString()}
                      </div>
                      <div className="text-gray-600 mb-6">Estimated Total Cost</div>
                      
                      <div className="space-y-4">
                        {Object.entries(tripCost.breakdown).map(([category, amount]) => (
                          <div key={category} className="flex justify-between items-center">
                            <span className="text-gray-700 capitalize">{category}</span>
                            <span className="font-semibold">₹{amount.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="h-64 bg-gray-50 rounded-2xl p-4">
                        {/* Cost chart would go here */}
                        <div className="text-center text-gray-500 flex items-center justify-center h-full">
                          Cost Distribution Chart
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Recommendations */}
              {recommendations.length > 0 && showRecommendations && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl p-8 border border-white/30 mb-8"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800">Personalized Recommendations</h3>
                    <button
                      onClick={() => setShowRecommendations(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recommendations.map(rec => (
                      <div key={rec.id} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-lg">
                        <div className="text-3xl mb-3">{rec.icon}</div>
                        <h4 className="font-bold text-gray-800 mb-2">{rec.name}</h4>
                        <p className="text-gray-600 text-sm">{rec.description}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Popular Destinations */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                    <TrendingUp className="w-7 h-7 text-blue-500" />
                    Popular Destinations
                    <span className="text-sm font-normal text-gray-500">
                      ({filteredDestinations.length} found)
                    </span>
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setFilteredDestinations([...filteredDestinations].sort((a, b) => a.price - b.price))}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                    >
                      Sort by Price
                    </button>
                    <button
                      onClick={() => setFilteredDestinations([...filteredDestinations].sort((a, b) => b.rating - a.rating))}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                    >
                      Sort by Rating
                    </button>
                  </div>
                </div>

                {isLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="bg-gray-100 animate-pulse rounded-2xl h-64"></div>
                    ))}
                  </div>
                ) : filteredDestinations.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredDestinations.map(dest => (
                      <motion.div
                        key={dest.id}
                        whileHover={{ y: -10, scale: 1.02 }}
                        className={`bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer ${
                          selectedDestination?.id === dest.id ? 'ring-2 ring-blue-500' : ''
                        }`}
                        onClick={() => handleDestinationSelect(dest)}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-3xl">{dest.type.split(' ')[0]}</div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(dest.id);
                            }}
                            className="text-gray-400 hover:text-pink-500 transition-colors"
                          >
                            <Heart className={`w-5 h-5 ${
                              favoriteDestinations.includes(dest.id) ? 'fill-pink-500 text-pink-500' : ''
                            }`} />
                          </button>
                        </div>
                        
                        <h4 className="text-xl font-bold text-gray-800 mb-2">{dest.name}</h4>
                        <p className="text-gray-600 mb-3">Best for {dest.bestFor}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {dest.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                              <span className="font-medium">{dest.rating}</span>
                            </div>
                            <div className="text-lg font-bold text-gray-800 mt-1">{dest.price}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-500">{dest.climate.temp}</div>
                            <div className="text-xs text-gray-500">{dest.climate.season}</div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-200">
                    <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-gray-700 mb-2">No destinations found</h4>
                    <p className="text-gray-500">Try different search terms or browse all destinations</p>
                  </div>
                )}
              </motion.div>

              {/* Selected Destination Details */}
              {selectedDestination && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-blue-500/5 via-cyan-500/5 to-purple-500/5 backdrop-blur-sm rounded-3xl p-8 border border-white/30"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">
                        {selectedDestination.name} Details
                      </h3>
                      <p className="text-gray-600">{selectedDestination.type} • {selectedDestination.bestFor}</p>
                    </div>
                    <button
                      onClick={() => setSelectedDestination(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-white/80 p-4 rounded-xl">
                          <div className="text-sm text-gray-500 mb-1">Best Time to Visit</div>
                          <div className="font-semibold">November - April</div>
                        </div>
                        <div className="bg-white/80 p-4 rounded-xl">
                          <div className="text-sm text-gray-500 mb-1">Average Stay</div>
                          <div className="font-semibold">5-7 Days</div>
                        </div>
                        <div className="bg-white/80 p-4 rounded-xl">
                          <div className="text-sm text-gray-500 mb-1">Visa Requirement</div>
                          <div className="font-semibold">On Arrival</div>
                        </div>
                        <div className="bg-white/80 p-4 rounded-xl">
                          <div className="text-sm text-gray-500 mb-1">Language</div>
                          <div className="font-semibold">English, Local</div>
                        </div>
                      </div>
                      
                      <div className="bg-white/80 p-6 rounded-2xl">
                        <h4 className="font-bold text-gray-800 mb-4">Top Activities</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { activity: "Beach Hopping", icon: "🏖️" },
                            { activity: "Cultural Shows", icon: "🎭" },
                            { activity: "Local Cuisine", icon: "🍛" },
                            { activity: "Water Sports", icon: "🏄" }
                          ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                              <span className="text-xl">{item.icon}</span>
                              <span className="text-gray-700">{item.activity}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-white/80 p-6 rounded-2xl">
                        <h4 className="font-bold text-gray-800 mb-4">Quick Facts</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Currency</span>
                            <span className="font-semibold">Local Currency</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Time Zone</span>
                            <span className="font-semibold">GMT +8</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Power Plugs</span>
                            <span className="font-semibold">Type C/G</span>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => setToCity(selectedDestination.name)}
                        className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        Select This Destination
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center text-gray-600 text-sm"
        >
          <div className="flex flex-wrap justify-center gap-6 mb-4">
            <span>✈️ Real-time Pricing</span>
            <span>🛡️ Travel Insurance Available</span>
            <span>📞 24/7 Support</span>
            <span>🌍 150+ Countries</span>
          </div>
          <p className="text-gray-500">
            Paradise Travel Planner © {new Date().getFullYear()} • Prices are estimates and may vary
          </p>
        </motion.div>
      </div>
    </div>
  );
}

// Helper component for ChevronRight icon (since it wasn't imported)
const ChevronRight = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);