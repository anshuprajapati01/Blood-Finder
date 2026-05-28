import { useState } from 'react';
import Hero from '../components/Hero';
import FindDonorSearch from '../components/FindDonorSearch';
import DonorResultsSection from '../components/DonorResultsSection';
import EmergencyRequestSection from '../components/EmergencyRequestSection';
import LiveEmergencyRequestsSection from '../components/LiveEmergencyRequestsSection';
import WhyChooseSection from '../components/WhyChooseSection';
import TestimonialsSection from '../components/TestimonialsSection';

const Home = () => {
  const [bloodGroup, setBloodGroup] = useState('');
  const [city, setCity] = useState('');
  const [hospital, setHospital] = useState('');

  return (
    <>
      <Hero />
      <EmergencyRequestSection />
      <LiveEmergencyRequestsSection />
      <WhyChooseSection />
      <FindDonorSearch 
        bloodGroup={bloodGroup} 
        setBloodGroup={setBloodGroup}
        city={city}
        setCity={setCity}
        hospital={hospital}
        setHospital={setHospital}
      />
      <DonorResultsSection 
        bloodGroup={bloodGroup}
        city={city}
      />
      <TestimonialsSection />
    </>
  );
};

export default Home;