import { useState } from 'react';
import Auth from './components/Auth';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  if (!token) return <Auth setToken={setToken} />;

  return (
    <div className="min-h-screen flex flex-col bg-gray-950 text-white">
      <Navbar onLogout={handleLogout} />
      
      <main className="flex-grow p-8">
        <div className="max-w-4xl mx-auto">
           {/* Yahan hum note generation ka dashboard dalenge */}
           <h2 className="text-xl text-gray-300">Kya padhna hai aaj, Pankaj?</h2>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;