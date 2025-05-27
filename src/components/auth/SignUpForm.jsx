'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import axios from '@/utils/axios';
import zxcvbn from 'zxcvbn';

const PasswordStrength = ({ password }) => {
  const score = zxcvbn(password).score;

  const getColor = () => {
    switch (score) {
      case 0: return 'bg-red-500';
      case 1: return 'bg-orange-500';
      case 2: return 'bg-yellow-500';
      case 3: return 'bg-green-500';
      case 4: return 'bg-green-600';
      default: return 'bg-gray-200';
    }
  };

  return (
    <div className="mt-2">
      <div className="h-2 bg-gray-200 rounded-full">
        <div
          className={`${getColor()} h-2 rounded-full transition-all`}
          style={{ width: `${(score + 1) * 25}%` }}
        />
      </div>
      <p className="text-sm mt-1 text-gray-600">
        Password strength: {['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'][score]}
      </p>
    </div>
  );
};

const SignUpForm = ({ onSwitch }) => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    profile: {
      fullName: ''
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      setIsSubmitting(true);
      
      const { data } = await axios.post('/user/add', {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        profile: {
          fullName: formData.profile.fullName
        }
      });

      toast.success('Account created successfully! Redirecting...');
      setTimeout(() => router.push('/dashboard'), 1500);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="max-w-md w-full mx-auto">
      <h2 className="text-xl md:text-2xl font-semibold mb-1">Create Fashionary Account</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Full Name Input */}
        <div>
          <label className="block text-sm font-semibold mb-1">Full Name</label>
          <input
            required
            value={formData.profile.fullName}
            onChange={(e) => setFormData({ ...formData, profile: {
              ...formData.profile,
              fullName: e.target.value
            }})}
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
            placeholder="Amanda Chen"
          />
        </div>

        {/* Username Input */}
        <div>
          <label className="block text-sm font-semibold mb-1">Username</label>
          <input
            required
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
            placeholder="amandachen_designs"
          />
        </div>

        {/* Email Input */}
        <div>
          <label className="block text-sm font-semibold mb-1">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
            placeholder="you@email.com"
          />
        </div>

        {/* Password Inputs */}
        <div className="space-y-2">
          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength="6"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 pr-10"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 px-3 text-gray-500"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {/* Password Strength Meter */}
            <PasswordStrength password={formData.password} />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 pr-10"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 px-3 text-gray-500"
              >
                {showConfirmPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3 px-4 text-white font-semibold rounded-lg transition ${
            isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isSubmitting ? 'Creating Account...' : 'Sign Up'}
        </button>
      </form>
      <p className="mt-6 text-gray-500 text-sm">
        Have an account?
        <button onClick={onSwitch} className="text-blue-600 font-semibold hover:underline ml-1">
          Sign in →
        </button>
      </p>
    </section>
  );
};

export default SignUpForm;
