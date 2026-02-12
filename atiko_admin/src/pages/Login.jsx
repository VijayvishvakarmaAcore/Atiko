// src/pages/Login.jsx
import { useState,useEffect } from 'react';
import { Shield, Mail, Lock, Heart, Laptop, Settings } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { login } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';



const Login = () => {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();
const { isLoading, isError, message, token } = useAppSelector(
  (state) => state.auth
);
useEffect(() => {
  if (token) {
    navigate('/dashboard'); // ya jo bhi next page ho
  }
}, [token, navigate]);

const handleSubmit = (e) => {
  e.preventDefault();
  dispatch(
    login({
      email,
      password,
    })
  );
};

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   // Handle login logic here
  //   console.log({ email, password, rememberMe });
  // };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center relative overflow-hidden p-4">
      {/* Background Decorative Elements */}
      <div className="absolute top-10 left-10 opacity-10">
        <Shield className="w-32 h-32 text-blue-400" />
      </div>
      
      <div className="absolute bottom-20 right-10 opacity-10">
        <Heart className="w-28 h-28 text-red-300" />
      </div>
      
      <div className="absolute top-1/3 right-20 opacity-10">
        <Laptop className="w-24 h-24 text-blue-300" />
      </div>
      
      <div className="absolute bottom-1/3 left-20 opacity-10">
        <Settings className="w-20 h-20 text-blue-200" />
      </div>

      {/* Login Card */}
      <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Admin Login</h1>
          <p className="text-gray-500 mt-2">Sign in to your SuperCare dashboard</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="Email address"
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="Password"
              required
            />
          </div>

          {/* Options Row */}
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Remember Me</span>
            </label>
            
            <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          {/* <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Login
          </button> */}

          <button
           type="submit"
           disabled={isLoading}
           className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
           ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500">
            © 2028 SuperCare Admin Dashboard
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;