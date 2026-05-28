import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import DonorCard from './DonorCard';
import { db } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

const SkeletonCard = () => (
  <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/30 animate-pulse">
    <div className="flex items-start justify-between mb-4">
      <div className="w-16 h-16 rounded-full bg-gray-200"></div>
      <div className="w-14 h-7 rounded-xl bg-gray-200"></div>
    </div>
    <div className="space-y-2 mb-4">
      <div className="w-32 h-5 bg-gray-200 rounded"></div>
      <div className="w-24 h-3.5 bg-gray-200 rounded"></div>
      <div className="w-28 h-3.5 bg-gray-200 rounded"></div>
      <div className="w-20 h-3 bg-gray-200 rounded"></div>
    </div>
    <div className="w-24 h-5 bg-gray-200 rounded-full mb-4"></div>
    <div className="flex space-x-2">
      <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
      <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
    </div>
  </div>
);

const DonorResultsSection = ({ bloodGroup, city }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  const filters = ['All', 'Available Now', 'Nearby', 'Emergency Ready'];

  useEffect(() => {
    const constraints = [];
    if (bloodGroup) {
      constraints.push(where('bloodGroup', '==', bloodGroup));
    }
    if (city) {
      constraints.push(where('city', '==', city));
    }

    const donorsRef = collection(db, 'donors');
    const q = constraints.length > 0 ? query(donorsRef, ...constraints) : donorsRef;

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedDonors = [];
      querySnapshot.forEach((doc) => {
        fetchedDonors.push({ id: doc.id, ...doc.data() });
      });
      setDonors(fetchedDonors);
      setLoading(false);
    }, (err) => {
      console.error('Error fetching donors: ', err);
      setDonors([]);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [bloodGroup, city]);

  const filteredDonors = donors.filter((donor) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Available Now') return donor.available;
    if (activeFilter === 'Nearby') return donor.city === city;
    if (activeFilter === 'Emergency Ready') return donor.emergencyReady;
    return true;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-10 right-20 w-64 h-64 bg-red-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-red-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mb-4">
            Available Blood Donors
          </h2>
          <p className="text-lg text-dark-text/70 max-w-2xl mx-auto">
            Connect with verified donors in your area. Find the right match for your blood type needs.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-300 ${activeFilter === filter ? 'bg-primary-red text-white shadow-lg' : 'bg-white/60 text-dark-text hover:bg-white border border-white/30'}`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Donor Cards Grid */}
        {loading ? (
          // Loading skeletons
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredDonors.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredDonors.map((donor, index) => (
              <DonorCard key={donor.id} donor={donor} index={index} />
            ))}
          </motion.div>
        ) : (
          // No results message
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-lg text-dark-text/60">No donors found matching your criteria.</p>
            <p className="text-sm text-dark-text/50 mt-2">Try adjusting your search filters.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default DonorResultsSection;