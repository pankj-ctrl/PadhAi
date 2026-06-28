import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Components imports
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages/Views imports (Assuming you saved the previous codes here)
import AiDashboard from './components/AiDashboard';
import PomodoroTimer from './components/PomodoroTimer';

const App = () => {
  return (
    <Router>
      {/* Wrapper to ensure Footer stays at the bottom */}
      <div className="min-h-screen flex flex-col bg-slate-50">
        
        {/* Navbar remains constant at the top */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            {/* Redirect root to dashboard by default */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            {/* App Routes */}
            <Route path="/dashboard" element={<AiDashboard />} />
            <Route path="/timer" element={<PomodoroTimer />} />
            
            {/* 404 Fallback Route */}
            <Route 
              path="*" 
              element={
                <div className="text-center py-20">
                  <h2 className="text-2xl font-bold text-gray-800">404 - Page Not Found</h2>
                  <p className="text-gray-500 mt-2">Bhai galat raste aa gaye ho, wapas dashboard chalo!</p>
                </div>
              } 
            />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </main>

        {/* Footer remains constant at the bottom */}
        <Footer />
        
      </div>
    </Router>
  );
};

export default App;