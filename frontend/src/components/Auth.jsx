import { useState } from 'react';
import axios from 'axios';

export default function Auth({ setToken }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin 
      ? 'http://localhost:5000/api/auth/login' 
      : 'http://localhost:5000/api/auth/register';

    try {
      const response = await axios.post(url, formData);
      localStorage.setItem('token', response.data.token);
      setToken(response.data.token);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-800 w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-400">
          {isLogin ? 'Welcome Back Padhaku!' : 'Join PadhAI 🚀'}
        </h2>
        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input 
              type="text" placeholder="Name" className="w-full p-3 bg-gray-800 rounded-lg border border-gray-700"
              onChange={(e) => setFormData({...formData, name: e.target.value})} />
          )}
          <input 
            type="email" placeholder="Email" className="w-full p-3 bg-gray-800 rounded-lg border border-gray-700"
            onChange={(e) => setFormData({...formData, email: e.target.value})} />
          <input 
            type="password" placeholder="Password" className="w-full p-3 bg-gray-800 rounded-lg border border-gray-700"
            onChange={(e) => setFormData({...formData, password: e.target.value})} />
          <button className="w-full bg-blue-600 p-3 rounded-lg font-bold hover:bg-blue-500 transition">
            {isLogin ? 'Login' : 'Signup'}
          </button>
        </form>
        <p className="mt-4 text-center text-gray-500 text-sm cursor-pointer" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Naya account chahiye?' : 'Pehle se account hai?'}
        </p>
      </div>
    </div>
  );
}