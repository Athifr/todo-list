import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Auth() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async (type) => {
    setLoading(true);
    const { error } =
      type === "LOGIN"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    if (error) alert(error.message);
    else
      alert(
        type === "LOGIN" ? "Logged in!" : "Check your email for confirmation!",
      );
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white shadow-lg rounded-2xl w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">To-Do List Pro</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-4 border rounded"
          onChange={(e) => setEmail(e.target.value)} // Pastikan e.target.value
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-6 border rounded"
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex gap-2">
          <button
            onClick={() => handleAuth("LOGIN")}
            disabled={loading}
            className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            {loading ? "..." : "Login"}
          </button>
          <button
            onClick={() => handleAuth("SIGNUP")}
            disabled={loading}
            className="flex-1 bg-gray-200 py-2 rounded hover:bg-gray-300"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
