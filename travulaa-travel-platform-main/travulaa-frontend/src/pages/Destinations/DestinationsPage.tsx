/**
 * Destinations Page
 * Browse all available destinations
 */
import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { theme } from '../../styles/theme';

const PageContainer = styled.div`
  min-height: 100vh;
  padding: ${theme.spacing(12)} ${theme.spacing(3)} ${theme.spacing(6)};
  background: ${theme.colors.background.default};
  max-width: 1400px;
  margin: 0 auto;
`;

const HeaderSection = styled(motion.div)`
  text-align: center;
  margin-bottom: ${theme.spacing(6)};
`;

const Title = styled(motion.h1)`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 4.8rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: ${theme.typography.fontSize.large};
  color: ${theme.colors.text.secondary};
  max-width: 700px;
  margin: 0 auto;
`;

const DestinationsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.spacing(3)};
`;

const DestinationCard = styled(motion.div)`
  position: relative;
  height: 400px;
  border-radius: ${theme.borderRadius.large};
  overflow: hidden;
  cursor: pointer;
  box-shadow: ${theme.shadows.medium};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.8) 100%);
    z-index: 1;
  }
`;

const DestinationImage = styled.div<{ $image: string }>`
  width: 100%;
  height: 100%;
  background-image: url(${({ $image }) => $image});
  background-size: cover;
  background-position: center;
  transition: transform ${theme.transitions.slow};

  ${DestinationCard}:hover & {
    transform: scale(1.1);
  }
`;

const DestinationContent = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: ${theme.spacing(3)};
  z-index: 2;
`;

const DestinationName = styled.h3`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.inverse};
  margin-bottom: ${theme.spacing(1)};
`;

const DestinationLocation = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: ${theme.spacing(2)};
`;

const TripCount = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing(0.5)};
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  padding: ${theme.spacing(0.75)} ${theme.spacing(1.5)};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.small};
  color: ${theme.colors.text.inverse};
`;

// Mock destinations data
const destinations = [
  {
    id: 1,
    name: 'Goa',
    location: 'Goa, India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
    tripCount: 5,
  },
  {
    id: 2,
    name: 'Manali',
    location: 'Himachal Pradesh, India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
    tripCount: 3,
  },
  {
    id: 3,
    name: 'Jaipur',
    location: 'Rajasthan, India',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800',
    tripCount: 4,
  },
  {
    id: 4,
    name: 'Kerala',
    location: 'Kerala, India',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
    tripCount: 6,
  },
  {
    id: 5,
    name: 'Ladakh',
    location: 'Jammu & Kashmir, India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
    tripCount: 2,
  },
  {
    id: 6,
    name: 'Rishikesh',
    location: 'Uttarakhand, India',
    image: 'https://images.unsplash.com/photo-1580114812267-e871aad9b8fb?w=800',
    tripCount: 4,
  },
];

const DestinationsPage = () => {
  const navigate = useNavigate();

  const handleDestinationClick = (destinationName: string) => {
    navigate(`/trips?destination=${destinationName.toLowerCase()}`);
  };

  return (
    <PageContainer>
      <HeaderSection
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Title
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          Explore Destinations
        </Title>
        <Subtitle
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Discover amazing places across India and beyond
        </Subtitle>
      </HeaderSection>

      <DestinationsGrid
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {destinations.map((destination, index) => (
          <DestinationCard
            key={destination.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            whileHover={{ scale: 1.03 }}
            onClick={() => handleDestinationClick(destination.name)}
          >
            <DestinationImage $image={destination.image} />
            <DestinationContent>
              <DestinationName>{destination.name}</DestinationName>
              <DestinationLocation>📍 {destination.location}</DestinationLocation>
              <TripCount>
                ✈️ {destination.tripCount} Trips Available
              </TripCount>
            </DestinationContent>
          </DestinationCard>
        ))}
      </DestinationsGrid>
    </PageContainer>
  );
};

export default DestinationsPage;

