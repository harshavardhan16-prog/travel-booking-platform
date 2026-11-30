/**
 * Stats/Counter Section
 * Animated counters showing achievements
 */
import { useEffect, useState, useRef } from 'react';
import styled from 'styled-components';
import { motion, useInView } from 'framer-motion';
import { theme } from '../../styles/theme';

const SectionContainer = styled.section`
  padding: ${theme.spacing(8)} ${theme.spacing(3)};
  background: ${theme.colors.primary.main};
  position: relative;
  overflow: hidden;
`;

const ContentWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
`;

const StatsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing(4)};
`;

const StatCard = styled(motion.div)`
  text-align: center;
  padding: ${theme.spacing(3)};
`;

const StatIcon = styled.div`
  font-size: 5rem;
  margin-bottom: ${theme.spacing(2)};
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
`;

const StatNumber = styled(motion.div)`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.inverse};
  margin-bottom: ${theme.spacing(1)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 5.6rem;
  }
`;

const StatLabel = styled.div`
  font-size: ${theme.typography.fontSize.large};
  color: rgba(255, 255, 255, 0.9);
  font-weight: ${theme.typography.fontWeight.medium};
`;

const BackgroundPattern = styled.div`
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 20px 20px, rgba(255, 255, 255, 0.1) 2px, transparent 0);
  background-size: 40px 40px;
  opacity: 0.3;
`;

interface StatItemProps {
  icon: string;
  end: number;
  label: string;
  suffix?: string;
}

const AnimatedCounter: React.FC<{ end: number; suffix?: string }> = ({ end, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = end / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, end]);

  return <StatNumber ref={ref}>{count.toLocaleString()}{suffix}</StatNumber>;
};

const stats: StatItemProps[] = [
  {
    icon: '✈️',
    end: 500,
    suffix: '+',
    label: 'Trips Organized',
  },
  {
    icon: '😊',
    end: 15000,
    suffix: '+',
    label: 'Happy Travelers',
  },
  {
    icon: '📍',
    end: 50,
    suffix: '+',
    label: 'Destinations',
  },
  {
    icon: '⭐',
    end: 98,
    suffix: '%',
    label: 'Satisfaction Rate',
  },
];

const StatsSection = () => {
  return (
    <SectionContainer>
      <BackgroundPattern />
      <ContentWrapper>
        <StatsGrid
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <StatIcon>{stat.icon}</StatIcon>
              <AnimatedCounter end={stat.end} suffix={stat.suffix} />
              <StatLabel>{stat.label}</StatLabel>
            </StatCard>
          ))}
        </StatsGrid>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default StatsSection;

