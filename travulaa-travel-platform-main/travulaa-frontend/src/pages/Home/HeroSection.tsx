import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { theme } from '@/styles/theme';

const HeroContainer = styled.section`
  position: relative;
  height: 100vh;
  min-height: 600px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AnimatedBackground = styled(motion.div)`
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  z-index: -1;
`;

const FloatingShape = styled(motion.div)<{ $color?: string }>`
  position: absolute;
  border-radius: 50%;
  opacity: 0.15;
  background: ${(props) => props.$color || '#ffffff'};
`;

const HeroContent = styled(motion.div)`
  text-align: center;
  color: white;
  z-index: 10;
  max-width: 1000px;
  padding: 0 2rem;
`;

const AnimatedTitle = styled(motion.h1)`
  font-size: 6rem;
  font-weight: 700;
  margin-bottom: 2rem;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: 4.5rem;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 3.5rem;
  }
`;

const TypewriterSubtitle = styled(motion.p)`
  font-size: 2.4rem;
  font-weight: 400;
  margin-bottom: 4rem;
  min-height: 3.6rem;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 1.8rem;
  }
`;

const ButtonGroup = styled(motion.div)`
  display: flex;
  gap: 2rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const PrimaryButton = styled(motion.button)`
  padding: 1.8rem 4rem;
  font-size: 1.8rem;
  font-weight: 600;
  background: white;
  color: ${theme.colors.primary.main};
  border: none;
  border-radius: 5rem;
  cursor: pointer;
  box-shadow: ${theme.shadows.lg};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: 1.5rem 3rem;
    font-size: 1.6rem;
  }
`;

const SecondaryButton = styled(motion.button)`
  padding: 1.8rem 4rem;
  font-size: 1.8rem;
  font-weight: 600;
  background: transparent;
  color: white;
  border: 2px solid white;
  border-radius: 5rem;
  cursor: pointer;

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: 1.5rem 3rem;
    font-size: 1.6rem;
  }
`;

const ScrollIndicator = styled(motion.div)`
  position: absolute;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  cursor: pointer;
`;

// Typewriter Component
const Typewriter = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[index];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentText.substring(0, displayText.length + 1));
          if (displayText === currentText) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayText(currentText.substring(0, displayText.length - 1));
          if (displayText === '') {
            setIsDeleting(false);
            setIndex((prev) => (prev + 1) % texts.length);
          }
        }
      },
      isDeleting ? 50 : 100,
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, index, texts]);

  return (
    <span>
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
      >
        |
      </motion.span>
    </span>
  );
};

export const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <HeroContainer>
      {/* Animated Gradient Background */}
      <AnimatedBackground
        animate={{
          background: [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
            'linear-gradient(135deg, #f093fb 0%, #667eea 100%)',
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          ],
        }}
        transition={{ duration: 20, repeat: Infinity }}
      />

      {/* Floating Shapes */}
      <FloatingShape
        style={{ y: y1, left: '10%', top: '15%' }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        $color="rgba(255, 255, 255, 0.1)"
      >
        <div style={{ width: '200px', height: '200px' }} />
      </FloatingShape>

      <FloatingShape
        style={{ y: y2, right: '15%', top: '25%' }}
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 15, repeat: Infinity }}
        $color="rgba(255, 255, 255, 0.08)"
      >
        <div style={{ width: '150px', height: '150px' }} />
      </FloatingShape>

      <FloatingShape
        style={{ y: y1, left: '70%', bottom: '20%' }}
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 18, repeat: Infinity }}
        $color="rgba(255, 255, 255, 0.12)"
      >
        <div style={{ width: '120px', height: '120px' }} />
      </FloatingShape>

      {/* Hero Content */}
      <HeroContent style={{ opacity }}>
        <AnimatedTitle
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Explore Your Dreams
        </AnimatedTitle>

        <TypewriterSubtitle
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <Typewriter
            texts={[
              'Weekend Getaways ✈️',
              'Mountain Adventures ⛰️',
              'Beach Escapes 🏖️',
              'Cultural Tours 🏛️',
              'Wildlife Safari 🦁',
            ]}
          />
        </TypewriterSubtitle>

        {/* Animated Buttons */}
        <ButtonGroup
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          <PrimaryButton
            whileHover={{ scale: 1.05, boxShadow: theme.shadows.xl }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (window.location.href = '/trips')}
          >
            Explore Trips
          </PrimaryButton>

          <SecondaryButton
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
          >
            Custom Package
          </SecondaryButton>
        </ButtonGroup>
      </HeroContent>

      {/* Scroll Indicator */}
      <ScrollIndicator
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        onClick={handleScrollDown}
      >
        <svg width="30" height="50" viewBox="0 0 30 50" fill="none">
          <rect
            x="1"
            y="1"
            width="28"
            height="48"
            rx="14"
            stroke="white"
            strokeWidth="2"
          />
          <motion.circle
            cx="15"
            cy="15"
            r="5"
            fill="white"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </svg>
      </ScrollIndicator>
    </HeroContainer>
  );
};

export default HeroSection;

