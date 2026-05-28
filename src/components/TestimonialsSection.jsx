import { motion } from 'framer-motion';
import TestimonialCard from './TestimonialCard';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    message: "Blood Finder connected me with a donor within minutes when my father needed urgent blood transfusion. The platform saved his life.",
    rating: 5,
    type: 'patient',
    bloodGroup: 'B+',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&q=80'
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    location: 'Delhi, India',
    message: "I've been donating blood regularly through Blood Finder for the past year. It's incredibly rewarding to know I'm helping save lives in my community.",
    rating: 5,
    type: 'donor',
    bloodGroup: 'O+',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&q=80'
  },
  {
    id: 3,
    name: 'Aisha Khan',
    location: 'Bangalore, India',
    message: "During my pregnancy, I had complications and needed rare blood type. Blood Finder's network came through for me and my baby. Forever grateful.",
    rating: 5,
    type: 'patient',
    bloodGroup: 'AB-',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&q=80'
  },
  {
    id: 4,
    name: 'Vikram Singh',
    location: 'Hyderabad, India',
    message: "The process of finding a blood donor was always stressful until I discovered Blood Finder. Now I can help others with just a few taps.",
    rating: 4,
    type: 'donor',
    bloodGroup: 'A+',
    avatar: 'https://images.unsplash.com/photo-1502680404945-ee08afcca11f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&q=80'
  },
  {
    id: 5,
    name: 'Neha Patel',
    location: 'Pune, India',
    message: "When my brother met with an accident, we were panicking about blood availability. Blood Finder provided multiple donor options instantly.",
    rating: 5,
    type: 'patient',
    bloodGroup: 'B-',
    avatar: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&q=80'
  }
];

const TestimonialsSection = () => {
  return (
    <motion.section
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.8 }}
      className="relative py-20 bg-red-50 overflow-hidden"
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-red-100/5 animate-move"></div>
        <div className="absolute top-0 left-0 w-full h-[200px] bg-red-500/10 animate-wave"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-red-900 mb-4">
            Lives We've Helped Save
          </h2>
          <p className="text-lg text-red-700 max-w-2xl mx-auto">
            Hear from those whose lives have been transformed by our community of donors and patients.
          </p>
        </div>

        {/* Testimonials grid */}
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ delay: 0.2 * testimonial.id, duration: 0.6 }}
              className="group"
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </motion.div>

        {/* Trust statistics */}
        <div className="relative mt-20 grid gap-8 md:grid-cols-3 text-center">
          <div className="px-4 py-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl">
            <p className="text-3xl font-bold text-red-600">10K+</p>
            <p className="text-sm text-red-700 mt-2">Lives Saved</p>
          </div>
          <div className="px-4 py-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl">
            <p className="text-3xl font-bold text-red-600">50K+</p>
            <p className="text-sm text-red-700 mt-2">Registered Donors</p>
          </div>
          <div className="px-4 py-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl">
            <p className="text-3xl font-bold text-red-600">500+</p>
            <p className="text-sm text-red-700 mt-2">Cities Covered</p>
          </div>
        </div>

        {/* Verified stories badge */}
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white text-xs px-4 py-2 rounded-full">
          Verified Stories
        </div>
      </div>
    </motion.section>
  );
};

export default TestimonialsSection;