/**
 * Testimonials Section
 * Customer reviews and ratings
 */
import { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { theme } from '../../styles/theme';

const SectionContainer = styled.section`
  padding: ${theme.spacing(10)} ${theme.spacing(3)};
  background: linear-gradient(180deg, ${theme.colors.background.default} 0%, ${theme.colors.background.paper} 100%);
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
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
  margin: 0 auto ${theme.spacing(6)};
`;

const TestimonialCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(6)};
  box-shadow: ${theme.shadows.large};
  max-width: 800px;
  margin: 0 auto;
  position: relative;
`;

const QuoteIcon = styled.div`
  font-size: 6rem;
  color: ${theme.colors.primary.light};
  opacity: 0.3;
  position: absolute;
  top: 20px;
  left: 20px;
`;

const TestimonialText = styled.p`
  font-size: ${theme.typography.fontSize.large};
  line-height: ${theme.typography.lineHeight.relaxed};
  color: ${theme.colors.text.primary};
  font-style: italic;
  margin-bottom: ${theme.spacing(4)};
  position: relative;
  z-index: 1;
`;

const AuthorSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing(2)};
`;

const AuthorAvatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.secondary.main} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.4rem;
  box-shadow: ${theme.shadows.medium};
`;

const AuthorInfo = styled.div`
  flex: 1;
`;

const AuthorName = styled.h4`
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(0.5)};
`;

const AuthorTrip = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
`;

const Rating = styled.div`
  display: flex;
  gap: ${theme.spacing(0.5)};
  font-size: 2rem;
`;

const NavigationButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing(2)};
  margin-top: ${theme.spacing(4)};
`;

const NavButton = styled(motion.button)`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 2px solid ${theme.colors.primary.main};
  background: ${theme.colors.background.paper};
  color: ${theme.colors.primary.main};
  font-size: 2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: ${theme.colors.primary.main};
    color: ${theme.colors.text.inverse};
  }
`;

const Indicators = styled.div`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing(1)};
  margin-top: ${theme.spacing(3)};
`;

const Indicator = styled.button<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? '40px' : '12px')};
  height: 12px;
  border-radius: 6px;
  border: none;
  background: ${({ $active }) => ($active ? theme.colors.primary.main : theme.colors.border.light)};
  cursor: pointer;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: ${theme.colors.primary.light};
  }
`;

const testimonials = [
  {
    text: "Absolutely amazing experience! The Goa trip was perfectly organized. From the beautiful beaches to the local cuisine, everything exceeded our expectations. The guide was knowledgeable and the group was fantastic. Highly recommend Travulaa!",
    author: "Priya Sharma",
    trip: "Goa Beach Paradise",
    rating: 5,
    avatar: "👩",
  },
  {
    text: "Best adventure of my life! The Manali trek was challenging but incredibly rewarding. The snow-capped mountains and pristine valleys were breathtaking. Thank you Travulaa for this unforgettable journey!",
    author: "Rahul Verma",
    trip: "Manali Snow Adventure",
    rating: 5,
    avatar: "👨",
  },
  {
    text: "Professional service and wonderful experience! The Kerala backwaters trip was so peaceful and rejuvenating. Every detail was taken care of. Will definitely book again with Travulaa!",
    author: "Anjali Patel",
    trip: "Kerala Backwaters",
    rating: 5,
    avatar: "👩‍🦰",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <SectionContainer>
      <ContentWrapper>
        <SectionTitle
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What Our Travelers Say
        </SectionTitle>
        <SectionSubtitle
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Real experiences from real travelers
        </SectionSubtitle>

        <AnimatePresence mode="wait">
          <TestimonialCard
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <QuoteIcon>"</QuoteIcon>
            <TestimonialText>{current.text}</TestimonialText>
            <AuthorSection>
              <AuthorAvatar>{current.avatar}</AuthorAvatar>
              <AuthorInfo>
                <AuthorName>{current.author}</AuthorName>
                <AuthorTrip>{current.trip}</AuthorTrip>
              </AuthorInfo>
              <Rating>
                {Array.from({ length: current.rating }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </Rating>
            </AuthorSection>
          </TestimonialCard>
        </AnimatePresence>

        <NavigationButtons>
          <NavButton
            onClick={prevTestimonial}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ←
          </NavButton>
          <NavButton
            onClick={nextTestimonial}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            →
          </NavButton>
        </NavigationButtons>

        <Indicators>
          {testimonials.map((_, index) => (
            <Indicator
              key={index}
              $active={index === currentIndex}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </Indicators>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default TestimonialsSection;

