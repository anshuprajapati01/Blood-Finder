import { useState } from 'react';
import { auth, db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Donate = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    bloodGroup: '',
    city: '',
    phone: '',
    available: false,
    lastDonationDate: '',
  });
  const [submitStatus, setSubmitStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ loading: true, success: false, error: null });

try {
       // Ensure user is authenticated
       if (!auth.currentUser) {
         throw new Error('User must be logged in to donate');
       }

       await addDoc(collection(db, 'donors'), {
        uid: auth.currentUser.uid,
        name: formData.fullName,
        bloodGroup: formData.bloodGroup,
        city: formData.city,
        phone: formData.phone,
        available: formData.available,
        lastDonated: formData.lastDonationDate,
        createdAt: serverTimestamp(),
        avatar: '', // empty string will trigger the fallback in DonorCard
        location: formData.city, // using city as location
        verified: true,
        totalDonations: 0,
        emergencyReady: false,
      });

      setSubmitStatus({ loading: false, success: true, error: null });
      // Reset form
      setFormData({
        fullName: '',
        bloodGroup: '',
        city: '',
        phone: '',
        available: false,
        lastDonationDate: '',
      });
    } catch (err) {
      setSubmitStatus({ loading: false, success: false, error: err.message });
    }
  };

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-primary-red mb-6">
          Become a Blood Donor
        </h1>
        {submitStatus.loading && (
          <p className="text-center text-primary-red">Saving your information...</p>
        )}
        {submitStatus.success && (
          <p className="text-center text-green-600">
            Thank you! Your donor profile has been saved.
          </p>
        )}
        {submitStatus.error && (
          <p className="text-center text-red-600">
            Error: {submitStatus.error}
          </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full pl-3 pr-3 py-2 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                Blood Group
              </label>
              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                required
                className="w-full pl-3 pr-3 py-2 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 appearance-none cursor-pointer"
              >
                <option value="">Select blood group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                City
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full pl-3 pr-3 py-2 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 placeholder:text-gray-400"
                placeholder="Enter your city"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full pl-3 pr-3 py-2 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 placeholder:text-gray-400"
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                name="available"
                checked={formData.available}
                onChange={handleChange}
                className="h-4 w-4 text-primary-red focus:ring-primary-red border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm font-medium text-dark-text">
                I am currently available to donate blood
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-text/80 mb-2">
              Last Donation Date (optional)
            </label>
            <input
              type="date"
              name="lastDonationDate"
              value={formData.lastDonationDate}
              onChange={handleChange}
              className="w-full pl-3 pr-3 py-2 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 bg-primary-red text-white rounded-xl font-medium transition-all duration-300 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitStatus.loading ? 'Saving...' : 'Become a Donor'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Donate;