import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

// Custom Lucide React icons to avoid SVG/path rendering errors
const AlertCircle = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </svg>
);

const Droplet = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
  </svg>
);

const Hospital = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 7v4" />
    <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
    <path d="M14 9h-4" />
    <path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" />
    <path d="M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16" />
  </svg>
);

const MapPin = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Clock = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 6v6l4 2" />
    <circle cx="12" cy="12" r="10" />
  </svg>
);

const HeartPulse = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
    <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
  </svg>
);

const LiveEmergencyRequestsSection = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('Setting up snapshot listener for emergencyRequests...');
    
    const q = query(
      collection(db, 'emergencyRequests'),
      where('status', '==', 'active')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      console.log('Snapshot received, docs count:', snapshot.docs.length);
      const requestsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })).sort((a, b) => {
        const timeA = a.createdAt?.seconds || 0;
        const timeB = b.createdAt?.seconds || 0;
        return timeB - timeA;
      }).slice(0, 6);
      
      console.log('Fetched requests:', requestsData);
      setRequests(requestsData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching emergency requests:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const pulseVariants = {
    hidden: { scale: 1 },
    visible: { 
      scale: [1, 1.03, 1], 
      transition: { 
        duration: 2, 
        repeat: Infinity, 
        ease: 'easeInOut' 
      } 
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'Critical': return 'bg-red-600';
      case 'High': return 'bg-red-500';
      case 'Medium': return 'bg-orange-500';
      case 'Low': return 'bg-yellow-500';
      default: return 'bg-red-500';
    }
  };

  const SkeletonCard = () => (
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-5 border border-white/30 shadow-lg animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-5 bg-gray-300/50 rounded-full w-24"></div>
        <div className="h-6 bg-gray-300/50 rounded-full w-20"></div>
      </div>
      <div className="space-y-3">
        <div className="h-4 bg-gray-300/50 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300/50 rounded w-1/2"></div>
        <div className="h-4 bg-gray-300/50 rounded w-2/3"></div>
      </div>
    </div>
  );

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-red-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-red-500/3 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <motion.div
              variants={pulseVariants}
              initial="hidden"
              animate="visible"
              className="bg-red-100 p-2 rounded-lg"
            >
              <AlertCircle className="h-5 w-5 text-red-600" />
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-text">
              Live Emergency Requests
            </h2>
          </div>
          <p className="text-lg text-dark-text/70 max-w-2xl mx-auto">
            Active emergency blood requests in real-time. Donate now to save lives.
          </p>
        </motion.div>

        {loading ? (
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[...Array(6)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </motion.div>
        ) : requests.length === 0 ? (
          <motion.div 
            variants={itemVariants}
            className="bg-white/60 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-lg text-center"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-red-50 p-4 rounded-full">
                <HeartPulse className="h-12 w-12 text-red-400" />
              </div>
              <h3 className="text-xl font-semibold text-dark-text">No Active Emergencies</h3>
              <p className="text-dark-text/60 max-w-md">
                There are currently no active emergency blood requests. Check back soon or submit your own request if needed.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {requests.map((request) => (
              <motion.div
                key={request.id}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/5 rounded-full -translate-y-10 translate-x-10 group-hover:translate-y-0 group-hover:translate-x-0 transition-transform duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${getUrgencyColor(request.urgency)}`}>
                      <Droplet className="h-3 w-3 mr-1" />
                      {request.urgency} Priority
                    </span>
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                      Emergency
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-dark-text mb-3">
                    {request.patientName}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-dark-text/70">
                      <Droplet className="h-4 w-4 mr-2 text-primary-red" />
                      <span className="text-sm">Blood Group: </span>
                      <span className="font-semibold text-primary-red ml-1">{request.bloodGroup}</span>
                    </div>
                    
                    <div className="flex items-center text-dark-text/70">
                      <Hospital className="h-4 w-4 mr-2 text-primary-red" />
                      <span className="text-sm truncate">{request.hospitalName}</span>
                    </div>
                    
                    <div className="flex items-center text-dark-text/70">
                      <MapPin className="h-4 w-4 mr-2 text-primary-red" />
                      <span className="text-sm">{request.city}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                    <div className="flex items-center text-dark-text/60 text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      <span>{formatTime(request.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};

export default LiveEmergencyRequestsSection;