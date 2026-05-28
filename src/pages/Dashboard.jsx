import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { 
  Droplet, 
  Heart, 
  Gift, 
  Bell, 
  Menu, 
  X, 
  Search, 
  Calendar, 
  Settings, 
  LogOut,
  Award,
  Activity,
  Users,
  Shield
} from 'lucide-react';
import { useAuth } from '../components/auth/AuthContext';
import { getUserProfile } from '../services/firestoreService';
import StatsCard from '../components/dashboard/StatsCard';
import ActivityItem from '../components/dashboard/ActivityItem';
import EmergencyRequestCard from '../components/dashboard/EmergencyRequestCard';

const Dashboard = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentUser } = useAuth();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (currentUser) {
      const fetchUserData = async () => {
        try {
          const data = await getUserProfile(currentUser.uid);
          setUserData(data);
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      };
      fetchUserData();
    }
  }, [currentUser]);

  // Build user object from Firestore data or use defaults
  const user = userData ? {
    name: userData.fullName || '',
    bloodType: userData.bloodGroup || '',
    avatar: userData.fullName 
      ? `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.fullName)}&background=EF4444&color=fff`
      : 'https://ui-avatars.com/api/?name=Unknown&background=EF4444&color=fff',
    city: userData.city || '',
    // We don't have state from Firestore, so we'll leave it empty string
    state: '',
    email: userData.email || '',
    phone: userData.phone || '',
    // We don't have these fields, so we'll set to 0 or empty string as appropriate
    dateOfBirth: '',
    gender: '',
    donationCount: 0,
    livesSaved: 0,
    rewardPoints: 0,
    emergencyResponses: 0,
    lastDonation: '',
    nextEligible: '',
    memberSince: '',
  } : {
    // Default user object (same as before) when there's no data
    name: 'John Doe',
    bloodType: 'O+',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=EF4444&color=fff',
    city: 'New York',
    state: 'NY',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-05-15',
    gender: 'Male',
    donationCount: 12,
    livesSaved: 36,
    rewardPoints: 2450,
    emergencyResponses: 3,
    lastDonation: '2024-01-15',
    nextEligible: '2024-04-15',
    memberSince: 'January 2023',
  };

  const stats = [
    { label: 'Total Donations', value: user.donationCount, icon: Droplet, color: 'text-red-600', bgColor: 'bg-red-50' },
    { label: 'Lives Saved', value: user.livesSaved, icon: Heart, color: 'text-pink-600', bgColor: 'bg-pink-50' },
    { label: 'Reward Points', value: user.rewardPoints, icon: Gift, color: 'text-amber-600', bgColor: 'bg-amber-50' },
    { label: 'Emergency Responses', value: user.emergencyResponses, icon: Shield, color: 'text-blue-600', bgColor: 'bg-blue-50' },
  ];

  const recentActivities = [
    { id: 1, type: 'donation', date: '2024-01-15', hospital: 'City Hospital', units: 2, status: 'completed' },
    { id: 2, type: 'eligibility', date: '2024-01-10', message: 'Eligible for next donation', status: 'info' },
    { id: 3, type: 'reward', date: '2024-01-05', points: 500, message: 'Monthly bonus earned', status: 'success' },
  ];

  const emergencyRequests = [
    { id: 1, bloodType: 'A+', location: 'Downtown Medical', distance: '2.5 km', urgent: true },
    { id: 2, bloodType: 'AB-', location: 'General Hospital', distance: '4.2 km', urgent: false },
  ];

  const notifications = [
    { id: 1, message: 'Your donation is eligible in 3 days', unread: true },
    { id: 2, message: 'New reward points added', unread: true },
  ];

  const quickActions = [
    { label: 'Find Donor', icon: Search, to: '/find-donor', color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Donate Blood', icon: Droplet, to: '/donate', color: 'text-pink-600', bg: 'bg-pink-50' },
    { label: 'Emergency Request', icon: Heart, to: '/emergency', color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Update Profile', icon: Users, to: '/settings', color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-move"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-move" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative flex min-h-screen">
          <DesktopSidebar />

          <div className="flex-1 md:pl-64">
            <MobileHeader mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="md:hidden bg-white/95 backdrop-blur-lg border-b border-gray-100"
                >
                  <MobileSidebar />
                </motion.div>
              )}
            </AnimatePresence>

            <main className="p-4 sm:p-6 lg:p-8">
              <WelcomeHeader user={user} />
              <QuickActions actions={quickActions} />
              <StatsGrid stats={stats} />
              <DashboardGrid 
                recentActivities={recentActivities}
                emergencyRequests={emergencyRequests}
                notifications={notifications}
              />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

const QuickActions = ({ actions }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8"
  >
    {actions.map((action, index) => (
      <motion.div
        key={action.label}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 + index * 0.05 }}
        whileHover={{ y: -4 }}
        className="bg-white/70 backdrop-blur-xl rounded-2xl border border-gray-100 p-4 text-center hover:shadow-lg transition-all duration-200 cursor-pointer"
      >
        <div className={`h-12 w-12 ${action.bg} rounded-xl flex items-center justify-center mx-auto mb-3`}>
          <action.icon className={`h-6 w-6 ${action.color}`} />
        </div>
        <p className="font-medium text-gray-900 text-sm">{action.label}</p>
      </motion.div>
    ))}
  </motion.div>
);

const DesktopSidebar = () => (
  <aside className="hidden md:block w-64 h-screen sticky top-0">
    <div className="h-full bg-white/70 backdrop-blur-xl border-r border-gray-100 p-6">
      <div className="flex items-center space-x-3 mb-8">
        <div className="p-2 bg-red-600 rounded-xl">
          <Droplet className="h-6 w-6 text-white" />
        </div>
        <span className="text-xl font-bold text-gray-900">Blood Finder</span>
      </div>

      <nav className="space-y-2">
        {[
          { to: '/dashboard', icon: Activity, label: 'Dashboard' },
          { to: '/my-donations', icon: Droplet, label: 'My Donations' },
          { to: '/rewards', icon: Gift, label: 'Rewards' },
          { to: '/blood-requests', icon: Heart, label: 'Blood Requests' },
          { to: '/settings', icon: Settings, label: 'Settings' },
        ].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-red-50 text-red-600' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-8 left-6 right-6">
        <button className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-all duration-200 w-full">
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  </aside>
);

const MobileHeader = ({ mobileMenuOpen, setMobileMenuOpen }) => (
  <header className="md:hidden bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-red-600 rounded-lg">
          <Droplet className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-bold text-gray-900">Blood Finder</span>
      </div>
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
      >
        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </div>
  </header>
);

const MobileSidebar = () => (
  <nav className="px-4 py-4 space-y-2 border-t border-gray-100">
    {[
      { to: '/dashboard', icon: Activity, label: 'Dashboard' },
      { to: '/my-donations', icon: Droplet, label: 'My Donations' },
      { to: '/rewards', icon: Gift, label: 'Rewards' },
      { to: '/blood-requests', icon: Heart, label: 'Blood Requests' },
      { to: '/settings', icon: Settings, label: 'Settings' },
    ].map((item) => (
      <NavLink
        key={item.to}
        to={item.to}
        className={({ isActive }) =>
          `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive ? 'bg-red-50 text-red-600' : 'text-gray-600 hover:bg-gray-50'
          }`
        }
      >
        <item.icon className="h-5 w-5" />
        <span className="font-medium">{item.label}</span>
      </NavLink>
    ))}
    <button className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-all duration-200 w-full text-left">
      <LogOut className="h-5 w-5" />
      <span className="font-medium">Logout</span>
    </button>
  </nav>
);

const WelcomeHeader = ({ user }) => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="mb-8"
  >
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user.name.split(' ')[0]}!
        </h1>
        <p className="text-gray-600">
          Your contribution saves lives. Thank you for being a hero.
        </p>
      </div>
      <div className="relative">
        <img
          src={user.avatar}
          alt={user.name}
          className="h-16 w-16 rounded-full border-4 border-red-100"
        />
        <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
          {user.bloodType}
        </div>
      </div>
    </div>
  </motion.div>
);

const StatsGrid = ({ stats }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ staggerChildren: 0.1 }}
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
  >
    {stats.map((stat, index) => (
      <motion.div
        key={stat.label}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <StatsCard {...stat} />
      </motion.div>
    ))}
  </motion.div>
);

const DashboardGrid = ({ recentActivities, emergencyRequests, notifications }) => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div className="lg:col-span-2 space-y-6">
      <RecentDonationActivity activities={recentActivities} />
      <UpcomingEligibility />
      <EmergencyRequests requests={emergencyRequests} />
    </div>
    <div className="space-y-6">
      <RewardProgress points={2450} nextTier={3000} />
      <NotificationsPanel notifications={notifications} />
    </div>
  </div>
);

const RecentDonationActivity = ({ activities }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl border border-gray-100 p-6"
  >
    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
      <Activity className="h-5 w-5 text-red-600" />
      <span>Recent Donation Activity</span>
    </h2>
    <div className="space-y-4">
      {activities.map((activity) => (
        <ActivityItem key={activity.id} activity={activity} />
      ))}
    </div>
  </motion.div>
);

const UpcomingEligibility = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl border border-gray-100 p-6"
  >
    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
      <Calendar className="h-5 w-5 text-red-600" />
      <span>Upcoming Donation Eligibility</span>
    </h2>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-600 mb-2">Next eligible date:</p>
        <p className="text-xl font-bold text-gray-900">March 15, 2024</p>
        <p className="text-sm text-gray-500">3 days remaining</p>
      </div>
      <div className="h-20 w-20 relative">
        <svg className="transform -rotate-90 h-20 w-20">
          <circle cx="40" cy="40" r="32" stroke="#E5E7EB" strokeWidth="8" fill="none" />
          <circle
            cx="40"
            cy="40"
            r="32"
            stroke="#EF4444"
            strokeWidth="8"
            fill="none"
            strokeDasharray={200}
            strokeDashoffset={200 - (27 * 200) / 100}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-900">
          27%
        </div>
      </div>
    </div>
  </motion.div>
);

const EmergencyRequests = ({ requests }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl border border-gray-100 p-6"
  >
    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
      <Heart className="h-5 w-5 text-red-600" />
      <span>Emergency Requests Nearby</span>
    </h2>
    <div className="space-y-3">
      {requests.map((request) => (
        <EmergencyRequestCard key={request.id} request={request} />
      ))}
    </div>
  </motion.div>
);

const RewardProgress = ({ points, nextTier }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl border border-gray-100 p-6"
  >
    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
      <Award className="h-5 w-5 text-amber-600" />
      <span>Reward Progress</span>
    </h2>
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-600">Current Points</span>
        <span className="font-bold text-gray-900">{points.toLocaleString()}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(points / nextTier) * 100}%` }}
          transition={{ duration: 1, delay: 0.4 }}
          className="h-3 bg-gradient-to-r from-amber-400 to-red-600 rounded-full"
        />
      </div>
      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-500">Platinum Tier</span>
        <span className="text-gray-500">{nextTier.toLocaleString()} pts</span>
      </div>
    </div>
  </motion.div>
);

const NotificationsPanel = ({ notifications }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl border border-gray-100 p-6"
  >
    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
      <Bell className="h-5 w-5 text-red-600" />
      <span>Notifications</span>
      <span className="ml-auto h-5 w-5 bg-red-600 rounded-full flex items-center justify-center text-white text-xs">
        {notifications.filter(n => n.unread).length}
      </span>
    </h2>
    <div className="space-y-3">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div className={`h-2 w-2 rounded-full mt-2 ${notification.unread ? 'bg-red-600' : 'bg-gray-300'}`} />
          <p className="text-sm text-gray-600 flex-1">{notification.message}</p>
        </div>
      ))}
    </div>
  </motion.div>
);

export default Dashboard;