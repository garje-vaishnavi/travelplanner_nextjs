"use client";

export default function Login() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      <h1 className="text-4xl font-bold text-black mb-6">Login</h1>

      <form className="flex flex-col gap-4 w-80">
        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded-lg text-black placeholder-gray-500"
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 rounded-lg text-black placeholder-gray-500"
        />

        <button className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition">
          Login
        </button>
      </form>

      <p className="mt-4 text-black">
        Don't have an account?{" "}
        <a href="/register" className="text-blue-600 underline">
          Register
        </a>
      </p>
    </div>
  );
}
