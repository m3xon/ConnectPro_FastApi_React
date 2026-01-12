import React, { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

const Register: React.FC = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user_type, setRole] = useState<"client" | "developer">("client");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // -----------------------------
  // Email / Password Register
  // -----------------------------
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
        // Send user registration request to FastAPI backend
        const response = await fetch("http://localhost:8000/users/signup", {  // Adjust this URL to your backend
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                password,
                full_name: fullName,
                user_type: user_type,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Something went wrong");
        }

        alert("Account created! Please check your email to confirm.");
        
        // localStorage.setItem('token', data.access_token);
        navigate("/login");

    } catch (error) {
        setError(error.message || "An error occurred.");
    } finally {
        setLoading(false);
    }
};

  // -----------------------------
  // Google Register / Login
  // -----------------------------
  const handleGoogleRegister = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + "/discover",
      },
    });

    if (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-2">
          Create an account
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Join thousands of entrepreneurs networking daily
        </p>

        {/* Google Button */}
        <button
          type="button"
          onClick={handleGoogleRegister}
          className="w-full border border-gray-300 rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50 transition mb-4"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        <div className="my-4 text-center text-gray-400 text-sm">
          OR CONTINUE WITH EMAIL
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">
            {error}
          </div>
        )}

        {/* Full Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium">Full Name</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full mt-1 p-2 border rounded-lg"
            placeholder="John Doe"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 p-2 border rounded-lg"
            placeholder="john@email.com"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 p-2 border rounded-lg"
            placeholder="••••••••"
          />
        </div>

        {/* Role */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            I am a
          </label>

          <label className="flex items-center gap-2 mb-2">
            <input
              type="radio"
              checked={user_type === "client"}
              onChange={() => setRole("client")}
            />
            Client (Looking for developers)
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={user_type === "developer"}
              onChange={() => setRole("developer")}
            />
            Developer (Looking for projects)
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 transition disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>

        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-teal-500 cursor-pointer"
          >
            Sign in
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;
