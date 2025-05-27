'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from '@/utils/axios';
import { toast } from 'react-hot-toast';

const SignInForm = ({ onSwitch }) => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const { data } = await axios.post('/api/user/authenticate', credentials);
      localStorage.setItem('fashionaryToken', data.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      
      toast.success('Welcome back!');
      router.push('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="max-w-md w-full mx-auto">
      <h2 className="text-xl font-semibold mb-1">Log in to your Fashionary account</h2>
      <form onSubmit={handleLogin} className="space-y-6">
        {/* Email Input */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            required
            value={credentials.email}
            onChange={(e) => setCredentials({...credentials, email: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="designer@email.com"
          />
        </div>

        {/* Password Input */}
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <div className="relative">
            <input
              type="password"
              required
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-4 text-white font-medium rounded-lg transition ${
            isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isLoading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
      <p className="mt-6 text-sm text-gray-500">
        New to Fashionary?
        <button onClick={onSwitch} className="font-semibold text-blue-600 hover:underline ml-1">
          Sign up →
        </button>
      </p>
    </section>
  );
};

export default SignInForm;
