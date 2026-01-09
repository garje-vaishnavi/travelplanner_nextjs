import Image from 'next/image';
import { Camera, User, Mail, Phone, MapPin, Save } from 'lucide-react';

export default function Profile() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur-xl opacity-70"></div>
                <div className="relative w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-2xl">
                  <User className="w-10 h-10 text-white" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-4">
              Your Profile
            </h1>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Manage and personalize your travel experience with us
            </p>
          </div>

          {/* Profile Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Side - Profile Picture & Stats */}
            <div className="lg:col-span-1">
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl shadow-blue-100/50">
                {/* Profile Image Upload */}
                <div className="relative group mb-8">
                  <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-white shadow-2xl">
                    <Image
                      src="/places/goa copy 2.jpg"
                      alt="Profile"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent"></div>
                  </div>
                  <button className="absolute bottom-4 right-1/2 translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all duration-300">
                    <Camera className="w-6 h-6 text-white" />
                  </button>
                </div>

                {/* User Info */}
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Alex Johnson</h2>
                  <p className="text-blue-500 font-medium mb-1">Platinum Member</p>
                  <p className="text-gray-500 text-sm">Traveler since 2020</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-white p-4 rounded-2xl text-center border border-blue-100">
                    <div className="text-2xl font-bold text-blue-600">12</div>
                    <div className="text-sm text-gray-600">Trips</div>
                  </div>
                  <div className="bg-gradient-to-br from-cyan-50 to-white p-4 rounded-2xl text-center border border-cyan-100">
                    <div className="text-2xl font-bold text-cyan-600">8</div>
                    <div className="text-sm text-gray-600">Countries</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Edit Form */}
            <div className="lg:col-span-2">
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl shadow-blue-100/50">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Personal Information</h2>
                    <p className="text-gray-500">Update your profile details</p>
                  </div>
                </div>

                <form className="space-y-6">
                  {/* Name Field */}
                  <div className="group">
                    <label className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <User className="w-4 h-4 text-blue-600" />
                      </div>
                      Full Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full px-6 py-4 bg-gradient-to-r from-blue-50/50 to-white rounded-2xl border-2 border-blue-100 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50 outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 group-hover:shadow-lg"
                        placeholder="Enter your full name"
                        defaultValue="Alex Johnson"
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="group">
                    <label className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                      <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                        <Mail className="w-4 h-4 text-cyan-600" />
                      </div>
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        className="w-full px-6 py-4 bg-gradient-to-r from-cyan-50/50 to-white rounded-2xl border-2 border-cyan-100 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200 focus:ring-opacity-50 outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 group-hover:shadow-lg"
                        placeholder="Enter your email"
                        defaultValue="alex@example.com"
                      />
                    </div>
                  </div>

                  {/* Contact Field */}
                  <div className="group">
                    <label className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <Phone className="w-4 h-4 text-indigo-600" />
                      </div>
                      Contact Number
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        className="w-full px-6 py-4 bg-gradient-to-r from-indigo-50/50 to-white rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 focus:ring-opacity-50 outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 group-hover:shadow-lg"
                        placeholder="Enter your contact number"
                        defaultValue="+1 234 567 8900"
                      />
                    </div>
                  </div>

                  {/* Location Field */}
                  <div className="group">
                    <label className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-purple-600" />
                      </div>
                      Location
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full px-6 py-4 bg-gradient-to-r from-purple-50/50 to-white rounded-2xl border-2 border-purple-100 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 focus:ring-opacity-50 outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 group-hover:shadow-lg"
                        placeholder="Enter your location"
                        defaultValue="New York, USA"
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-6">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group"
                    >
                      <Save className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      <span>Save Changes</span>
                    </button>
                    <button
                      type="button"
                      className="px-8 py-4 border-2 border-gray-300 text-gray-600 font-semibold rounded-2xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-300"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm rounded-2xl p-6 border border-blue-200/30">
                  <h3 className="font-semibold text-gray-800 mb-2">Travel Preferences</h3>
                  <p className="text-gray-600 text-sm">Adventure • Luxury • Cultural</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl p-6 border border-purple-200/30">
                  <h3 className="font-semibold text-gray-800 mb-2">Next Trip</h3>
                  <p className="text-gray-600 text-sm">Bali, Indonesia - Dec 2024</p>
                </div>
              </div>
            </div>
          </div>

          {/* Achievement Badges */}
          <div className="mt-12">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl shadow-blue-100/50">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Travel Achievements</h3>
              <div className="flex flex-wrap gap-4">
                {['Globe Trotter', 'Food Explorer', 'Adventure Seeker', 'Luxury Traveler', 'Cultural Enthusiast'].map((badge, index) => (
                  <div key={index} className="bg-gradient-to-r from-blue-100 to-cyan-100 px-4 py-2 rounded-full flex items-center gap-2">
                    <span className="text-blue-600 font-medium">{badge}</span>
                    <span className="text-blue-400">🏆</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add to your global CSS:
/*
@keyframes blob {
  0% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
  100% {
    transform: translate(0px, 0px) scale(1);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}
*/