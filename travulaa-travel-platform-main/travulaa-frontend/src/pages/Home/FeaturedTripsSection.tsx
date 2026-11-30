/**
 * Featured Trips Section
 * Displays featured trips on the homepage with animations
 */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';
import { Trip } from '../../types/trip.types';
import { tripService } from '../../services/tripService';
import { TripCard } from '../../components/common/TripCard/TripCard';

const SectionContainer = styled.section`
  padding: ${theme.spacing(10)} ${theme.spacing(3)};
  background: linear-gradient(180deg, ${theme.colors.background.default} 0%, #f8f9fa 100%);
  max-width: 1400px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing(6)};
`;

const SectionTitle = styled(motion.h2)`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 4rem;
  }
`;

const SectionSubtitle = styled(motion.p)`
  font-size: ${theme.typography.fontSize.large};
  color: ${theme.colors.text.secondary};
  max-width: 700px;
  margin: 0 auto ${theme.spacing(4)};
`;

const TripsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: ${theme.spacing(3)};
  margin-bottom: ${theme.spacing(4)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  }
`;

const ViewAllButton = styled(motion.button)`
  display: block;
  margin: 0 auto;
  padding: ${theme.spacing(2)} ${theme.spacing(5)};
  background: ${theme.colors.primary.main};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  box-shadow: ${theme.shadows.medium};

  &:hover {
    background: ${theme.colors.primary.dark};
    box-shadow: ${theme.shadows.large};
    transform: translateY(-2px);
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
`;

const Spinner = styled(motion.div)`
  width: 50px;
  height: 50px;
  border: 4px solid ${theme.colors.border.light};
  border-top-color: ${theme.colors.primary.main};
  border-radius: 50%;
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: ${theme.spacing(4)};
  color: ${theme.colors.error.main};
  font-size: ${theme.typography.fontSize.large};
`;

const FeaturedTripsSection = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedTrips();
  }, []);

  const fetchFeaturedTrips = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await tripService.getFeaturedTrips();
      setTrips(data.slice(0, 6)); // Show max 6 trips on homepage
    } catch (err) {
      console.error('Failed to fetch featured trips:', err);
      setError('Unable to load trips. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SectionContainer>
        <LoadingContainer>
          <Spinner
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        </LoadingContainer>
      </SectionContainer>
    );
  }

  if (error) {
    return (
      <SectionContainer>
        <ErrorMessage>{error}</ErrorMessage>
      </SectionContainer>
    );
  }

  if (trips.length === 0) {
    return null;
  }

  return (
    <SectionContainer>
      <SectionHeader>
        <SectionTitle
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          ⭐ Featured Trips
        </SectionTitle>
        <SectionSubtitle
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Handpicked adventures for unforgettable experiences
        </SectionSubtitle>
      </SectionHeader>

      <TripsGrid
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {trips.map((trip, index) => (
          <TripCard key={trip.tripId} trip={trip} index={index} />
        ))}
      </TripsGrid>

      <ViewAllButton
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/trips')}
      >
        View All Trips
      </ViewAllButton>
    </SectionContainer>
  );
};

export default FeaturedTripsSection;

