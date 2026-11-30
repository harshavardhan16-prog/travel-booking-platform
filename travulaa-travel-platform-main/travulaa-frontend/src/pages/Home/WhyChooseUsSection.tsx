/**
 * Why Choose Us Section
 * Highlights the benefits of booking with Travulaa
 */
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';

const SectionContainer = styled.section`
  padding: ${theme.spacing(10)} ${theme.spacing(3)};
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
`;

const ContentWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
`;

const SectionTitle = styled(motion.h2)`
  text-align: center;
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.inverse};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 4rem;
  }
`;

const SectionSubtitle = styled(motion.p)`
  text-align: center;
  font-size: ${theme.typography.fontSize.large};
  color: rgba(255, 255, 255, 0.9);
  max-width: 700px;
  margin: 0 auto ${theme.spacing(6)};
`;

const FeaturesGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${theme.spacing(4)};
  margin-bottom: ${theme.spacing(6)};
`;

const FeatureCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(4)};
  text-align: center;
  transition: all ${theme.transitions.normal};

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }
`;

const IconWrapper = styled(motion.div)`
  width: 80px;
  height: 80px;
  margin: 0 auto ${theme.spacing(3)};
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
`;

const FeatureTitle = styled.h3`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.inverse};
  margin-bottom: ${theme.spacing(2)};
`;

const FeatureDescription = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: rgba(255, 255, 255, 0.85);
  line-height: ${theme.typography.lineHeight.relaxed};
`;

const BackgroundShapes = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`;

const Shape = styled(motion.div)<{ $top?: string; $left?: string; $size?: string }>`
  position: absolute;
  top: ${({ $top }) => $top || '50%'};
  left: ${({ $left }) => $left || '50%'};
  width: ${({ $size }) => $size || '300px'};
  height: ${({ $size }) => $size || '300px'};
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  filter: blur(60px);
`;

const features = [
  {
    icon: '🎯',
    title: 'Best Price Guarantee',
    description: 'We guarantee the best prices for all our trips. Find a better deal? We\'ll match it!',
  },
  {
    icon: '🛡️',
    title: 'Safe & Secure',
    description: 'Your safety is our priority. All trips include insurance and safety measures.',
  },
  {
    icon: '🌟',
    title: 'Expert Guides',
    description: 'Experience destinations with our professional and knowledgeable local guides.',
  },
  {
    icon: '💳',
    title: 'Easy Booking',
    description: 'Book your dream trip in just a few clicks. Simple, fast, and hassle-free.',
  },
  {
    icon: '🔄',
    title: 'Flexible Cancellation',
    description: 'Plans change? No problem. Enjoy flexible cancellation policies on most trips.',
  },
  {
    icon: '🎁',
    title: 'Exclusive Deals',
    description: 'Get access to exclusive discounts, early bird offers, and seasonal promotions.',
  },
];

const WhyChooseUsSection = () => {
  return (
    <SectionContainer>
      <BackgroundShapes>
        <Shape
          $top="10%"
          $left="10%"
          $size="400px"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <Shape
          $top="60%"
          $left="80%"
          $size="350px"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
      </BackgroundShapes>

      <ContentWrapper>
        <SectionTitle
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Why Choose Travulaa?
        </SectionTitle>
        <SectionSubtitle
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Your trusted travel partner for unforgettable adventures
        </SectionSubtitle>

        <FeaturesGrid
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <IconWrapper
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {feature.icon}
              </IconWrapper>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default WhyChooseUsSection;

