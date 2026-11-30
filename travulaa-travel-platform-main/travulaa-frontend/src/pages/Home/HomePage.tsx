import { motion } from 'framer-motion';
import HeroSection from './HeroSection';
import FeaturedTripsSection from './FeaturedTripsSection';
import WhyChooseUsSection from './WhyChooseUsSection';
import HowItWorksSection from './HowItWorksSection';
import StatsSection from './StatsSection';
import TestimonialsSection from './TestimonialsSection';
import NewsletterSection from './NewsletterSection';

const HomePage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection />
      <FeaturedTripsSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <StatsSection />
      <TestimonialsSection />
      <NewsletterSection />
    </motion.div>
  );
};

export default HomePage;

