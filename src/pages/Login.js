import React, { useState } from 'react';
import { Mail, Lock, User, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { demoCredentials } from '../data/mockData';

const Login = ({ setIsLoggedIn }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // Simple login validation
      if (formData.email === demoCredentials.username && formData.password === demoCredentials.password) {
        setIsLoggedIn(true);
        navigate("/");
      } else if (formData.email === "farmer@kisan" && formData.password === "Kisan@123") {
        setIsLoggedIn(true);
        navigate("/");
      } else {
        setError("Invalid credentials. Try farmer@kisan / Kisan@123");
      }
    } else {
      // Signup validation
      if (!formData.name || !formData.email || !formData.phone || !formData.password) {
        setError("All fields are required");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      setIsLoggedIn(true);
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-kisan-green-500 to-kisan-green-700 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="bg-gradient-to-r from-kisan-green-600 to-kisan-orange-500 p-8 text-white text-center rounded-t-lg">
          <h1 className="text-3xl font-bold mb-2">Kisan Update</h1>
          <p className="text-sm text-green-100">Tech se Tarakki</p>
        </div>

        {/* Form Content */}
        <div className="p-8">
          {/* Toggle Buttons */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 font-semibold rounded-lg transition ${
                isLogin
                  ? "bg-kisan-green-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 font-semibold rounded-lg transition ${
                !isLogin
                  ? "bg-kisan-green-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field (Signup only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <div className="flex items-center bg-gray-100 rounded-lg px-4">
                  <User size={18} className="text-gray-500" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="राज कुमार"
                    className="flex-1 bg-transparent py-3 pl-3 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Email/Username Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {isLogin ? "Username / Email" : "Email"}
              </label>
              <div className="flex items-center bg-gray-100 rounded-lg px-4">
                <Mail size={18} className="text-gray-500" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={isLogin ? "farmer@kisan" : "your@email.com"}
                  className="flex-1 bg-transparent py-3 pl-3 focus:outline-none"
                />
              </div>
            </div>

            {/* Phone Field (Signup only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <div className="flex items-center bg-gray-100 rounded-lg px-4">
                  <Phone size={18} className="text-gray-500" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="94XXXXXXXX"
                    className="flex-1 bg-transparent py-3 pl-3 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="flex items-center bg-gray-100 rounded-lg px-4">
                <Lock size={18} className="text-gray-500" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={isLogin ? "Kisan@123" : "Enter strong password"}
                  className="flex-1 bg-transparent py-3 pl-3 focus:outline-none"
                />
              </div>
            </div>

            {/* Confirm Password (Signup only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
                <div className="flex items-center bg-gray-100 rounded-lg px-4">
                  <Lock size={18} className="text-gray-500" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    className="flex-1 bg-transparent py-3 pl-3 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-100 border-l-4 border-red-500 text-red-700 text-sm rounded">
                {error}
              </div>
            )}

            {/* Demo Credentials */}
            {isLogin && (
              <div className="p-3 bg-kisan-green-50 border-l-4 border-kisan-green-600 text-kisan-green-700 text-xs rounded">
                <p className="font-semibold mb-1">Demo Credentials:</p>
                <p>Email: farmer@kisan</p>
                <p>Password: Kisan@123</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-6 bg-gradient-to-r from-kisan-green-600 to-kisan-orange-500 text-white font-bold py-3 rounded-lg hover:shadow-lg transition"
            >
              {isLogin ? "Login" : "Create Account"}
            </button>
          </form>

          {/* Forgot Password Link */}
          {isLogin && (
            <p className="text-center text-sm text-gray-600 mt-4">
              <a href="#" className="text-kisan-green-600 hover:underline font-semibold">
                Forgot Password?
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
