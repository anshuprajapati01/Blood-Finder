import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  UserPlus, 
  Droplet, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Phone, 
  MapPin,
  Heart,
  Loader2
} from 'lucide-react';
import { useAuth } from '../components/auth/AuthContext';
import { useToasts } from '../components/notifications/ToastContext';
import { saveUserProfile } from '../services/firestoreService';
import { serverTimestamp } from 'firebase/firestore';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    bloodGroup: '',
    city: '',
    confirmPassword: '',
    terms: false,
  });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToasts();
  const { register, googleSignIn, googleLogin, currentUser } = useAuth();
  const [registrationComplete, setRegistrationComplete] = useState(false);

  useEffect(() => {
    if (registrationComplete && currentUser) {
      navigate('/dashboard', { replace: true });
    }
  }, [registrationComplete, currentUser, navigate]);

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: '', color: '' };
    if (pwd.length < 6) return { score: 1, label: 'Weak', color: 'bg-red-500' };
    if (pwd.length < 10) return { score: 2, label: 'Medium', color: 'bg-yellow-500' };
    if (pwd.length < 14) return { score: 3, label: 'Strong', color: 'bg-green-500' };
    return { score: 4, label: 'Very Strong', color: 'bg-primary-red' };
  };

  const passwordStrength = getPasswordStrength(password);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (name === 'password') {
      setPassword(value);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      await googleLogin();
      // Success - registration is complete
      setRegistrationComplete(true);
    } catch (error) {
      // Error
      addToast({
        type: 'emergency',
        title: 'Google sign-up failed',
        message: error.message,
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== formData.confirmPassword) {
      addToast({
        type: 'emergency',
        title: 'Password mismatch',
        message: 'Please make sure your passwords match.',
      });
      return;
    }

    setLoading(true);
     try {
       const userCredential = await register(formData.email, password);
       // Save user profile to Firestore
       const userData = {
         fullName: formData.fullName,
         email: formData.email,
         phone: formData.phone,
         bloodGroup: formData.bloodGroup,
         city: formData.city,
         createdAt: serverTimestamp(),
       };
       await saveUserProfile(userCredential.user.uid, userData);
// Success
        addToast({
          type: 'success',
          title: 'Account created',
          message: 'Welcome to Blood Finder! Your account has been successfully created.',
        });
        setRegistrationComplete(true);
     } catch (error) {
      // Error
      addToast({
        type: 'emergency',
        title: 'Sign up failed',
        message: error.message,
      });
    } finally {
      setLoading(false);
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
            <UserPlus className="h-16 w-16 text-primary-red" strokeWidth={1.5} />
          </motion.div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Become a Life Saver Today
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Join our community of heroes. Your registration can help connect 
            patients with life-saving blood donors in critical moments.
          </p>
          
          <div className="space-y-4 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary-red rounded-full"></div>
              <span className="text-gray-600">One registration, infinite possibilities to save lives</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary-red rounded-full"></div>
              <span className="text-gray-600">Verified donor network at your fingertips</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary-red rounded-full"></div>
              <span className="text-gray-600">Make your first donation, make a difference</span>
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
            <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100"
          >
            <div className="hidden lg:block mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
              <p className="text-gray-500">Register to start saving lives</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-red transition-colors duration-200"
                    placeholder="John Doe"
                  />
                </div>
              </div>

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
                    className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-red transition-colors duration-200"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-red transition-colors duration-200"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bloodGroup" className="block text-sm font-medium text-gray-700 mb-2">
                  Blood Group
                </label>
                <div className="relative">
                  <Droplet className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <select
                    id="bloodGroup"
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-red transition-colors duration-200 appearance-none"
                  >
                    <option value="">Select Blood Group</option>
                    {bloodGroups.map(group => (
                      <option key={group} value={group}>{group}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-red transition-colors duration-200"
                    placeholder="New York"
                  />
                </div>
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
                    value={password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-12 py-3 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-red transition-colors duration-200"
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
                {password && (
                  <div className="mt-2">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className={`h-full ${passwordStrength.color} transition-all duration-300`} style={{ width: `${passwordStrength.score * 25}%` }}></div>
                      </div>
                      <span className="text-xs font-medium text-gray-600">{passwordStrength.label}</span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-10 pr-12 py-3 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-red transition-colors duration-200"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <input
                  type="checkbox"
                  id="terms"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 text-primary-red border-gray-300 rounded focus:ring-primary-red"
                />
                <label htmlFor="terms" className="text-sm text-gray-600">
                  I agree to the{' '}
                  <NavLink to="/terms" className="text-primary-red hover:text-red-600 font-medium">
                    Terms & Conditions
                  </NavLink>
                  {' '}and{' '}
                  <NavLink to="/privacy" className="text-primary-red hover:text-red-600 font-medium">
                    Privacy Policy
                  </NavLink>
                </label>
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
                    <span className="mr-2">Creating account...</span>
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <Heart className="h-5 w-5" />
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
                 className="w-full py-3.5 bg-white border border-gray-200 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center space-x-2"
               >
                 {googleLoading ? (
                   <>
                     <span className="mr-2">Signing up with Google...</span>
                     <Loader2 className="h-4 w-4 animate-spin" />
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

               <p className="mt-6 text-center text-sm text-gray-600">
                Already have an account?{' '}
                <NavLink 
                  to="/login" 
                  className="font-medium text-primary-red hover:text-red-600 transition-colors duration-200"
                >
                  Sign in
                </NavLink>
              </p>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;