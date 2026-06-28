import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import GenerateNotes from "./pages/GenerateNotes";

import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import MyNotes from "./pages/MyNotes";
import ViewNote from "./pages/ViewNote";
import Flashcards from "./pages/Flashcards";
import AIChat from "./pages/AIChat";
import Pomodoro from "./pages/Pomodoro.jsx"
import Profile from "./pages/Profile.jsx"

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>

        <Toaster position="top-right" />

        <Routes>

          {/* Public */}

          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/signup" element={<Signup />} />

          {/* Protected */}

          <Route element={<ProtectedRoute />}>

            <Route element={<DashboardLayout />}>

              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

              <Route
                path="/dashboard/generate"
                element={<GenerateNotes />}
              />

              <Route
                path="/dashboard/chat"
                element={<AIChat />}
              />

              <Route
                path="/dashboard/notes"
                element={<MyNotes />}
              />

              <Route
                path="/dashboard/notes/:id"
                element={<ViewNote />}
              />

              <Route
                path="/dashboard/pomodoro"
                element={<Pomodoro />}
              />

              <Route
                path="/dashboard/profile"
                element={<Profile />}
              />

            </Route>

          </Route>

        </Routes>


      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;