import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import Auth from "./components/Auth";
import TodoList from "./components/TodoList";

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    // 1. Cek session saat pertama kali buka app
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // 2. Dengerin perubahan status (Login/Logout) secara realtime
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {!session ? (
        <Auth />
      ) : (
        <div className="p-8">
          {/* Header Section */}
          <div className="flex justify-between items-center max-w-4xl mx-auto mb-8">
            <h1 className="text-2xl font-bold text-blue-600 italic">To-Do Pro</h1>
            <button
              onClick={() => supabase.auth.signOut()}
              className="text-sm bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 transition font-medium"
            >
              Logout
            </button>
          </div>

          {/* Main Dashboard */}
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <p className="mb-6 text-gray-600 border-b pb-4">
              Halo, <span className="font-bold text-gray-800">{session.user.email}</span>! 
              Let's get things done today.
            </p>

            {/* Komponen Utama To-Do List */}
            <TodoList session={session} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;