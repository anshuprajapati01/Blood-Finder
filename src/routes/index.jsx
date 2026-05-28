import { Route, Routes as RouterRoutes } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Donate from '../pages/Donate';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Register from '../pages/Register';
import BloodBanks from '../pages/BloodBanks';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import ProtectedRoute from '../components/ProtectedRoute';
import PublicRoute from '../components/PublicRoute';

const Routes = () => {
  return (
    <RouterRoutes>
      <Route index element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/donate-blood" element={<Donate />} />
      <Route path="/donate" element={<Donate />} />
      <Route path="/find-donor" element={<Home />} />
      <Route path="/blood-banks" element={<BloodBanks />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    </RouterRoutes>
  );
};

export default Routes;