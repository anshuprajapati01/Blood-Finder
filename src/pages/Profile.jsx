import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Gift, Shield, MapPin, Droplet, Edit, Share2, Download, Calendar, Award } from 'lucide-react';
import { useAuth } from '../components/auth/AuthContext';
import { getUserProfile, getDonorProfile } from '../services/firestoreService';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import StatsCard from '../components/dashboard/StatsCard';

const DonorAvailabilityToggle = ({ available, onToggle, loading }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30 mb-6"
  >
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">Donor Availability</h3>
        <p className="text-gray-600 text-sm mt-1">
          {available ? 'You are available to donate blood' : 'You are currently unavailable'}
        </p>
      </div>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
        disabled={loading}
        className={`relative inline-flex h-12 w-24 items-center justify-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 ${
          available ? 'bg-emerald-500' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-6 w-6 rounded-full bg-white shadow-lg transition-transform ${
            available ? 'translate-x-4' : '-translate-x-4'
          }`}
        />
        <span className="sr-only">{available ? 'Available' : 'Unavailable'}</span>
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </motion.button>
    </div>
  </motion.div>
);

const QuickActionButtons = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.25 }}
    className="flex flex-wrap gap-3 mb-6"
  >
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center space-x-2 px-4 py-2 bg-white/80 border border-gray-200 text-gray-700 rounded-xl font-medium transition-all duration-200 hover:bg-white"
    >
      <Download className="h-4 w-4" />
      <span>Download Certificate</span>
    </motion.button>
  </motion.div>
);

const EmergencyAvailabilityToggle = ({ available, setAvailable }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30 mb-6"
  >
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">Emergency Availability</h3>
        <p className="text-gray-600 text-sm mt-1">
          {available ? 'Available for emergency requests' : 'Not available for emergency requests'}
        </p>
      </div>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setAvailable(!available)}
        className={`relative inline-flex h-12 w-24 items-center justify-center rounded-full transition-colors ${
          available ? 'bg-emerald-500' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-6 w-6 rounded-full bg-white shadow-lg transition-transform ${
            available ? 'translate-x-4' : '-translate-x-4'
          }`}
        />
      </motion.button>
    </div>
  </motion.div>
);

const UserInformationSection = ({ user }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30 mb-6"
  >
    <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
    <div className="space-y-3">
      <div className="flex justify-between py-2 border-b border-gray-100">
        <span className="text-gray-600">Email</span>
        <span className="text-gray-900">{user.email}</span>
      </div>
      <div className="flex justify-between py-2 border-b border-gray-100">
        <span className="text-gray-600">Phone</span>
        <span className="text-gray-900">{user.phone}</span>
      </div>
      <div className="flex justify-between py-2 border-b border-gray-100">
        <span className="text-gray-600">Location</span>
        <span className="text-gray-900">{user.city}, {user.state}</span>
      </div>
    </div>
  </motion.div>
);

const DonationHistoryTimeline = ({ history }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.45 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30 mb-6"
  >
    <h3 className="text-lg font-semibold text-gray-900 mb-4">Donation History</h3>
    <div className="space-y-4">
      {history.map((item) => (
        <div key={item.id} className="flex items-center space-x-3 py-2">
          <Calendar className="h-5 w-5 text-red-600" />
          <div>
            <p className="text-gray-900 font-medium">{item.hospital}</p>
            <p className="text-gray-600 text-sm">{item.date} - {item.units} units</p>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const AchievementBadgesSection = ({ achievements }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30 mb-6"
  >
    <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h3>
    <div className="flex flex-wrap gap-3">
      {achievements.map((achievement) => (
        <div
          key={achievement.id}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-medium ${
            achievement.earned
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          <achievement.icon className="h-3 w-3" />
          <span>{achievement.title}</span>
        </div>
      ))}
    </div>
  </motion.div>
);

const RewardProgressSection = ({ points, nextTier }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.55 }}
    className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30"
  >
    <h3 className="text-lg font-semibold text-gray-900 mb-2">Reward Progress</h3>
    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
      <div
        className="bg-gradient-to-r from-red-500 to-pink-500 h-2 rounded-full"
        style={{ width: `${Math.min((points / nextTier) * 100, 100)}%` }}
      />
    </div>
    <p className="text-gray-600 text-sm">{points} / {nextTier} points</p>
  </motion.div>
);

const ProfileHeader = ({ user }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 }}
    className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/30 mb-6"
  >
    <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-4">
      <div className="flex items-center space-x-4">
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="h-20 w-20 rounded-full border-4 border-red-100"
          />
          <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
            {user.bloodType}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
          <div className="flex items-center space-x-2 text-gray-600 mt-1">
            <MapPin className="h-4 w-4" />
            <span>{user.city}, {user.state}</span>
          </div>
        </div>
      </div>
      <div className="flex space-x-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 px-4 py-2 bg-white/80 border border-gray-200 text-gray-700 rounded-xl font-medium transition-all duration-200 hover:bg-white"
        >
          <Edit className="h-4 w-4" />
          <span>Edit</span>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 px-4 py-2 bg-white/80 border border-gray-200 text-gray-700 rounded-xl font-medium transition-all duration-200 hover:bg-white"
        >
          <Share2 className="h-4 w-4" />
          <span>Share</span>
        </motion.button>
      </div>
    </div>
  </motion.div>
);

const Profile = () => {
  const [emergencyAvailable, setEmergencyAvailable] = useState(true);
  const [donorAvailable, setDonorAvailable] = useState(true);
  const [donorLoading, setDonorLoading] = useState(false);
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
      const fetchDonorData = async () => {
        try {
          const data = await getDonorProfile(currentUser.uid);
          if (data) {
            setDonorAvailable(data.available !== false);
          }
        } catch (error) {
          console.error('Error fetching donor data:', error);
        }
      };
      fetchUserData();
      fetchDonorData();
    }
  }, [currentUser]);

  // Build user object from Firestore data or use defaults
  const user = userData ? {
    name: userData.fullName || '',
    bloodType: userData.bloodGroup || '',
    avatar: userData.fullName 
      ? `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.fullName)}&background=EF4444&color=fff&size=128`
      : 'https://ui-avatars.com/api/?name=Unknown&background=EF4444&color=fff&size=128',
    city: userData.city || '',
    state: '', // We don't have state from Firestore
    email: userData.email || '',
    phone: userData.phone || '',
    dateOfBirth: '', // We don't have date of birth
    gender: '', // We don't have gender
    donationCount: 0, // We don't have donation count
    livesSaved: 0, // We don't have lives saved
    rewardPoints: 0, // We don't have reward points
    emergencyResponses: 0, // We don't have emergency responses
    lastDonation: '', // We don't have last donation date
    nextEligible: '', // We don't have next eligible date
    memberSince: '', // We don't have member since
  } : {
    // Default user object (same as before) when there's no data
    name: 'John Doe',
    bloodType: 'O+',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=EF4444&color=fff&size=128',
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

  const donationHistory = [
    { id: 1, date: '2024-01-15', hospital: 'City Hospital', units: 2, status: 'completed' },
    { id: 2, date: '2023-12-10', hospital: 'General Medical Center', units: 1, status: 'completed' },
    { id: 3, date: '2023-11-05', hospital: 'St. Mary\'s Hospital', units: 2, status: 'completed' },
    { id: 4, date: '2023-10-20', hospital: 'Downtown Clinic', units: 1, status: 'completed' },
  ];

  const achievements = [
    { id: 1, title: 'First Donation', icon: Droplet, earned: true, date: 'Jan 2023' },
    { id: 2, title: 'Lifesaver', icon: Heart, earned: true, date: 'Mar 2023', description: 'Saved 25+ lives' },
    { id: 3, title: 'Platinum Donor', icon: Award, earned: true, date: 'Dec 2023', description: '10+ donations' },
    { id: 4, title: 'Emergency Hero', icon: Shield, earned: true, date: 'Jan 2024', description: '5 emergency responses' },
    { id: 5, title: 'Community Champion', icon: Gift, earned: false, description: 'Donate 20 times' },
  ];

  const stats = [
    { label: 'Total Donations', value: user.donationCount, icon: Droplet, color: 'text-red-600', bgColor: 'bg-red-50' },
    { label: 'Lives Saved', value: user.livesSaved, icon: Heart, color: 'text-pink-600', bgColor: 'bg-pink-50' },
    { label: 'Reward Points', value: user.rewardPoints, icon: Gift, color: 'text-amber-600', bgColor: 'bg-amber-50' },
    { label: 'Emergency Responses', value: user.emergencyResponses, icon: Shield, color: 'text-blue-600', bgColor: 'bg-blue-50' },
  ];

  const handleDonorToggle = async () => {
    setDonorLoading(true);
    try {
      const donorRef = doc(db, 'donors', currentUser.uid);
      await updateDoc(donorRef, {
        available: !donorAvailable,
        lastUpdated: new Date(),
      });
      setDonorAvailable(!donorAvailable);
    } catch (error) {
      console.error('Error updating donor availability:', error);
    } finally {
      setDonorLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-move"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-move" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
            <p className="text-gray-600 mt-2">Manage your account and view your donation statistics</p>
          </motion.div>

          <ProfileHeader user={user} />
          <DonorAvailabilityToggle available={donorAvailable} onToggle={handleDonorToggle} loading={donorLoading} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Donation Statistics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <StatsCard {...stat} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <QuickActionButtons />
          <EmergencyAvailabilityToggle available={emergencyAvailable} setAvailable={setEmergencyAvailable} />
          <UserInformationSection user={user} />
          <DonationHistoryTimeline history={donationHistory} />
          <AchievementBadgesSection achievements={achievements} />
          <RewardProgressSection points={user.rewardPoints} nextTier={3000} />
        </div>
      </div>
    </div>
  );
};

export default Profile;