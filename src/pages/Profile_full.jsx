import { useState, useEffect } from 'react';

import { motion } from 'framer-motion';

import { Heart, Gift, Shield, MapPin, Droplet, Edit, Share2, Download, Calendar, Award } from 'lucide-react';

import { useAuth } from '../components/auth/AuthContext';

import { getUserProfile, getDonorProfile, updateDonorAvailability } from '../services/firestoreService';

import StatsCard from '../components/dashboard/StatsCard';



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

            setDonorAvailable(data.availability !== false); // if availability is false, set to false, else true (default true)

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

      await updateDonorAvailability(currentUser.uid, !donorAvailable);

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

          <DonorAvailabilityToggle 

            available={donorAvailable} 

            setAvailable={handleDonorToggle} 

            loading={donorLoading}

          />

          <UserInformationSection user={user} />

          <DonationHistoryTimeline history={donationHistory} />

          <AchievementBadgesSection achievements={achievements} />

          <RewardProgressSection points={user.rewardPoints} nextTier={3000} />

        </div>

      </div>

    </div>

  );

};



const ProfileHeader = ({ user }) => (

  <motion.div

   

