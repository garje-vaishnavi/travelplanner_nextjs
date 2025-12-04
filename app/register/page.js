"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { API } from "../../services/api";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please enter all fields",
      });
      return;
    }

    try {
      await API.post("/auth/register", { email, password });

      await Swal.fire({
        icon: "success",
        title: "Registered Successfully!",
        text: "You can now login.",
        confirmButtonColor: "#2563eb",
      });

      window.location.href = "/login";
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err?.response?.data?.message || "Something went wrong",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-4xl font-bold text-black mb-6 text-center">
          Create Account
        </h1>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 p-3 rounded-lg text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="border border-gray-300 p-3 rounded-lg text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition w-full font-semibold"
          >
            Register
          </button>
        </form>

        <p className="mt-4 text-black text-center">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 underline font-medium">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
