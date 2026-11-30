/**
 * How It Works Section
 * Step-by-step guide for booking
 */
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';

const SectionContainer = styled.section`
  padding: ${theme.spacing(10)} ${theme.spacing(3)};
  background: ${theme.colors.background.default};
`;

const ContentWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  text-align: center;
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 4rem;
  }
`;

const SectionSubtitle = styled(motion.p)`
  text-align: center;
  font-size: ${theme.typography.fontSize.large};
  color: ${theme.colors.text.secondary};
  max-width: 700px;
  margin: 0 auto ${theme.spacing(8)};
`;

const StepsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${theme.spacing(6)};
  position: relative;

  @media (min-width: ${theme.breakpoints.tablet}) {
    &::before {
      content: '';
      position: absolute;
      top: 60px;
      left: 15%;
      right: 15%;
      height: 2px;
      background: linear-gradient(90deg, 
        ${theme.colors.primary.main} 0%, 
        ${theme.colors.secondary.main} 50%, 
        ${theme.colors.primary.main} 100%
      );
      z-index: 0;
    }
  }
`;

const StepCard = styled(motion.div)`
  text-align: center;
  position: relative;
  z-index: 1;
`;

const StepNumber = styled(motion.div)`
  width: 120px;
  height: 120px;
  margin: 0 auto ${theme.spacing(3)};
  background: linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.secondary.main} 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 5rem;
  box-shadow: ${theme.shadows.large};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    inset: -10px;
    border-radius: 50%;
    background: linear-gradient(135deg, ${theme.colors.primary.light} 0%, ${theme.colors.secondary.light} 100%);
    opacity: 0.3;
    z-index: -1;
  }
`;

const StepTitle = styled.h3`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};
`;

const StepDescription = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

const steps = [
  {
    emoji: '🔍',
    title: 'Browse Trips',
    description: 'Explore our curated collection of amazing trips and destinations worldwide.',
  },
  {
    emoji: '📅',
    title: 'Select Dates',
    description: 'Choose your preferred dates and customize your travel experience.',
  },
  {
    emoji: '💳',
    title: 'Secure Payment',
    description: 'Book securely with our trusted payment gateway and get instant confirmation.',
  },
  {
    emoji: '✈️',
    title: 'Pack & Go!',
    description: 'Receive your itinerary and get ready for an unforgettable adventure!',
  },
];

const HowItWorksSection = () => {
  return (
    <SectionContainer>
      <ContentWrapper>
        <SectionTitle
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          How It Works
        </SectionTitle>
        <SectionSubtitle
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Book your dream trip in 4 simple steps
        </SectionSubtitle>

        <StepsContainer>
          {steps.map((step, index) => (
            <StepCard
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 * index }}
            >
              <StepNumber
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {step.emoji}
              </StepNumber>
              <StepTitle>{step.title}</StepTitle>
              <StepDescription>{step.description}</StepDescription>
            </StepCard>
          ))}
        </StepsContainer>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default HowItWorksSection;

