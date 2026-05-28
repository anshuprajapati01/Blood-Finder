import { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Droplet, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Heart
} from 'lucide-react';
import { useAuth } from '../components/auth/AuthContext';
import { useToasts } from '../components/notifications/ToastContext';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();
  const { login, googleSignIn, googleLogin } = useAuth();
  const { addToast } = useToasts();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      try {
        await login(formData.email, formData.password);
        // Success
        addToast({
          type: 'success',
          title: 'Login successful',
          message: 'Welcome back!',
        });
        navigate('/dashboard', { replace: true });
      } catch (error) {
        // Error
        addToast({
          type: 'emergency',
          title: 'Login failed',
          message: error.message,
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      await googleLogin();
      // Success
      addToast({
        type: 'success',
        title: 'Google sign-in successful',
        message: 'Welcome back!',
      });
      navigate('/dashboard', { replace: true });
    } catch (error) {
      // Error
      addToast({
        type: 'emergency',
        title: 'Google sign-in failed',
        message: error.message,
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-red/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12 bg-gradient-to-br from-primary-red/5 to-red-900/10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-md text-center"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 2, 0]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="mx-auto mb-8 w-32 h-32 bg-primary-red/20 rounded-full flex items-center justify-center"
          >
            <Heart className="h-16 w-16 text-primary-red" strokeWidth={1.5} />
          </motion.div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Your Life Saving Journey Starts Here
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Join thousands of donors making a difference. Every drop counts, 
            every donation matters. Together, we're building a healthier tomorrow.
          </p>
          
          <div className="space-y-4 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary-red rounded-full"></div>
              <span className="text-gray-600">Find donors in seconds, not hours</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary-red rounded-full"></div>
              <span className="text-gray-600">Connect with verified blood banks</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary-red rounded-full"></div>
              <span className="text-gray-600">Save lives with a simple donation</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="mx-auto mb-4 w-16 h-16 bg-primary-red/10 rounded-full flex items-center justify-center"
            >
              <Droplet className="h-8 w-8 text-primary-red" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100"
          >
            <div className="hidden lg:block mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-500">Sign in to continue saving lives</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50/50 border ${errors.email ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-red transition-colors duration-200`}
                    placeholder="you@example.com"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-12 py-3 bg-gray-50/50 border ${errors.password ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-red transition-colors duration-200`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-red border-gray-300 rounded focus:ring-primary-red"
                  />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <NavLink 
                  to="/forgot-password" 
                  className="text-sm text-primary-red hover:text-red-600 font-medium transition-colors duration-200"
                >
                  Forgot password?
                </NavLink>
              </div>

              <motion.button
                whileHover={{ scale: !loading && 1.02 }}
                whileTap={{ scale: !loading && 0.98 }}
                disabled={loading}
                type="submit"
                className={`w-full py-3.5 bg-primary-red text-white rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-red-600 transition-colors duration-200 shadow-lg shadow-primary-red/25 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                  <>
                    <span className="mr-2">Signing in...</span>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.3" stroke="currentColor"/>
                      <path d="M12 6v6M12 12l4-4" strokeLinecap="square"/>
                    </svg>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </motion.button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              <motion.button
                onClick={handleGoogleSignIn}
                whileHover={{ scale: !googleLoading && 1.02 }}
                whileTap={{ scale: !googleLoading && 0.98 }}
                disabled={googleLoading}
                type="button"
                className={`w-full py-3.5 bg-white border border-gray-200 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center space-x-2 ${googleLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {googleLoading ? (
                  <>
                    <span className="mr-2">Signing in with Google...</span>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.3" stroke="currentColor"/>
                      <path d="M12 6v6M12 12l4-4" strokeLinecap="square"/>
                    </svg>
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.45-1.66 2.5-3.19 2.5V24h6.09c3.86-3.34 6.11-8.46 6.11-14.25Z"/>
                      <path fill="#34A853" d="m7.14 14.96 6.59 5.04c1.77-1.57 3.15-3.81 3.88-6.42V11.3h-6.09v4.26c1.53 0 3.06-.41 4.29-1.22l-2.21-2.21c-.93.27-2 .44-3.29.01Z"/>
                      <path fill="#FBBC05" d="M12 7.94c1.13 0 2.27.38 3.19 1.22l2.21-2.21C16.13 5.42 14.09 4.75 12 4.75c-3.86 0-6.11 3.34-6.11 6.11 0 3.31 1.49 6.21 4.1 8.45l2.22-2.22Z"/>
                      <path fill="#EA4335" d="M12 4.75c-3.86 0-6.11 3.34-6.11 6.11 0 3.31 1.49 6.21 4.1 8.45l2.22-2.22c-1.53-1.24-2.59-3.04-2.59-5.29s1.06-4.05 2.59-5.29l-2.22-2.22Z"/>
                    </svg>
                    <span>Continue with Google</span>
                  </>
                )}
              </motion.button>

              <p className="mt-8 text-center text-sm text-gray-600">
                Don't have an account?{' '}
                <NavLink 
                  to="/register" 
                  className="font-medium text-primary-red hover:text-red-600 transition-colors duration-200"
                >
                  Create account
                </NavLink>
              </p>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;