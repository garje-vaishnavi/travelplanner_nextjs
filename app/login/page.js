"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { API } from "../../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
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
      const response = await API.post("/auth/login", { email, password });

      // Save token
      localStorage.setItem("token", response.data.token);

      await Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: "Redirecting to Travel Planner...",
        confirmButtonColor: "#2563eb",
      });

      // Redirect to Travel Planner
      window.location.href = "/planner";

    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: err?.response?.data?.message || "Invalid Email or Password",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      <h1 className="text-4xl font-bold text-black mb-6">Login</h1>

      <form onSubmit={handleLogin} className="flex flex-col gap-4 w-80">
        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded-lg text-black placeholder-gray-500"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 rounded-lg text-black placeholder-gray-500"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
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
