import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Droplet,
  LogOut
} from 'lucide-react';
import NotificationBell from './notifications/NotificationBell';
import { useAuth } from './auth/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      // Handle error if needed
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Droplet className="h-5 w-5 text-red-600" />
            <span className="text-xl font-bold text-gray-900">Blood Finder</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLink 
              to="/" 
              className={(props) => 
                props.isActive 
                  ? 'text-red-600 font-medium px-3 py-2 rounded-md border border-red-600/20 hover:bg-red-50 transition-colors duration-200'
                  : 'text-gray-600 hover:text-gray-900 hover:border-gray-300/20 px-3 py-2 rounded-md transition-colors duration-200'
              }
            >
              Home
            </NavLink>
            
            <NavLink 
              to="/find-donor" 
              className={(props) => 
                props.isActive 
                  ? 'text-red-600 font-medium px-3 py-2 rounded-md border border-red-600/20 hover:bg-red-50 transition-colors duration-200'
                  : 'text-gray-600 hover:text-gray-900 hover:border-gray-300/20 px-3 py-2 rounded-md transition-colors duration-200'
              }
            >
              Find Donor
            </NavLink>
            
            <NavLink 
              to="/donate-blood" 
              className={(props) => 
                props.isActive 
                  ? 'text-red-600 font-medium px-3 py-2 rounded-md border border-red-600/20 hover:bg-red-50 transition-colors duration-200'
                  : 'text-gray-600 hover:text-gray-900 hover:border-gray-300/20 px-3 py-2 rounded-md transition-colors duration-200'
              }
            >
              Donate Blood
            </NavLink>
            
            <NavLink 
              to="/blood-banks" 
              className={(props) => 
                props.isActive 
                  ? 'text-red-600 font-medium px-3 py-2 rounded-md border border-red-600/20 hover:bg-red-50 transition-colors duration-200'
                  : 'text-gray-600 hover:text-gray-900 hover:border-gray-300/20 px-3 py-2 rounded-md transition-colors duration-200'
              }
            >
              Blood Banks
            </NavLink>
            
            <NavLink 
              to="/about" 
              className={(props) => 
                props.isActive 
                  ? 'text-red-600 font-medium px-3 py-2 rounded-md border border-red-600/20 hover:bg-red-50 transition-colors duration-200'
                  : 'text-gray-600 hover:text-gray-900 hover:border-gray-300/20 px-3 py-2 rounded-md transition-colors duration-200'
              }
            >
              About
            </NavLink>
            
            <NavLink 
              to="/contact" 
              className={(props) => 
                props.isActive 
                  ? 'text-red-600 font-medium px-3 py-2 rounded-md border border-red-600/20 hover:bg-red-50 transition-colors duration-200'
                  : 'text-gray-600 hover:text-gray-900 hover:border-gray-300/20 px-3 py-2 rounded-md transition-colors duration-200'
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Buttons and Mobile Menu */}
          <div className="flex items-center space-x-3">
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-md hover:bg-gray-50 transition-colors duration-200"
              aria-label="Open menu"
            >
              {isOpen ? (
                <X className="h-5 w-5 text-gray-600" />
              ) : (
                <Menu className="h-5 w-5 text-gray-600" />
              )}
            </button>

            {/* Auth Buttons */}
            {currentUser ? (
              <>
                {/* Notification Bell */}
                <NotificationBell />
                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-md hover:bg-gray-50 transition-colors duration-200"
                >
                  <LogOut className="h-5 w-5 text-gray-600" />
                </button>
              </>
            ) : (
              <>
                {/* Login Button */}
                <NavLink 
                  to="/login" 
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  Login
                </NavLink>

                {/* Register Button */}
                <NavLink 
                  to="/register" 
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200 font-medium"
                >
                  Register
                </NavLink>

                {/* Notification Bell */}
                <NotificationBell />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-100/50"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
              <div className="space-y-4">
                <NavLink 
                  to="/" 
                  className={(props) => 
                    props.isActive 
                      ? 'block px-3 py-2 rounded-md text-base font-medium text-red-600 bg-red-50'
                      : 'block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50 transition-colors duration-200'
                  }
                >
                  Home
                </NavLink>
                
                <NavLink 
                  to="/find-donor" 
                  className={(props) => 
                    props.isActive 
                      ? 'block px-3 py-2 rounded-md text-base font-medium text-red-600 bg-red-50'
                      : 'block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50 transition-colors duration-200'
                  }
                >
                  Find Donor
                </NavLink>
                
                <NavLink 
                  to="/donate-blood" 
                  className={(props) => 
                    props.isActive 
                      ? 'block px-3 py-2 rounded-md text-base font-medium text-red-600 bg-red-50'
                      : 'block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50 transition-colors duration-200'
                  }
                >
                  Donate Blood
                </NavLink>
                
                <NavLink 
                  to="/blood-banks" 
                  className={(props) => 
                    props.isActive 
                      ? 'block px-3 py-2 rounded-md text-base font-medium text-red-600 bg-red-50'
                      : 'block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50 transition-colors duration-200'
                  }
                >
                  Blood Banks
                </NavLink>
                
                <NavLink 
                  to="/about" 
                  className={(props) => 
                    props.isActive 
                      ? 'block px-3 py-2 rounded-md text-base font-medium text-red-600 bg-red-50'
                      : 'block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50 transition-colors duration-200'
                  }
                >
                  About
                </NavLink>
                
                <NavLink 
                  to="/contact" 
                  className={(props) => 
                    props.isActive 
                      ? 'block px-3 py-2 rounded-md text-base font-medium text-red-600 bg-red-50'
                      : 'block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50 transition-colors duration-200'
                  }
                >
                  Contact
                </NavLink>
              </div>
              
              <div className="mt-6 space-y-3">
                {currentUser ? (
                  <>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-center px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200"
                    >
                      Logout
                    </button>
                   </>
                 ) : (
                  <>
                    <NavLink 
                      to="/login" 
                      className="block w-full text-center px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200"
                    >
                      Login
                    </NavLink>
                    
                    <NavLink 
                      to="/register" 
                      className="block w-full text-center px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200 font-medium"
                    >
                      Register
                    </NavLink>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;