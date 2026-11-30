/**
 * Trip Details Page
 * Displays complete information about a single trip
 */
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';
import { Trip } from '../../types/trip.types';
import { tripService } from '../../services/tripService';
import toast from 'react-hot-toast';

const PageContainer = styled.div`
  min-height: 100vh;
  padding-top: ${theme.spacing(10)};
  background: ${theme.colors.background.default};
`;

const HeroImage = styled(motion.div)<{ $imageUrl: string }>`
  width: 100%;
  height: 500px;
  background-image: url(${({ $imageUrl }) => $imageUrl});
  background-size: cover;
  background-position: center;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%);
  }
`;

const HeroContent = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: ${theme.spacing(4)};
  color: ${theme.colors.text.inverse};
  max-width: 1400px;
  margin: 0 auto;
`;

const TripTitle = styled(motion.h1)`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 5rem;
  }
`;

const TripMeta = styled(motion.div)`
  display: flex;
  gap: ${theme.spacing(3)};
  flex-wrap: wrap;
  align-items: center;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing(1)};
  font-size: ${theme.typography.fontSize.large};
`;

const ContentSection = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: ${theme.spacing(6)} ${theme.spacing(3)};
  display: grid;
  grid-template-columns: 1fr;
  gap: ${theme.spacing(4)};

  @media (min-width: ${theme.breakpoints.desktop}) {
    grid-template-columns: 2fr 1fr;
  }
`;

const MainContent = styled.div`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(4)};
  box-shadow: ${theme.shadows.medium};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(3)};
  display: flex;
  align-items: center;
  gap: ${theme.spacing(1)};
`;

const Description = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  line-height: ${theme.typography.lineHeight.relaxed};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing(4)};
  white-space: pre-line;
`;

const DestinationsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: ${theme.spacing(2)};
  margin-bottom: ${theme.spacing(4)};
`;

const DestinationCard = styled(motion.div)`
  background: ${theme.colors.background.default};
  padding: ${theme.spacing(2)};
  border-radius: ${theme.borderRadius.medium};
  display: flex;
  align-items: center;
  gap: ${theme.spacing(1.5)};
  box-shadow: ${theme.shadows.small};
`;

const DestinationInfo = styled.div`
  flex: 1;
`;

const DestinationName = styled.div`
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(0.5)};
`;

const DestinationLocation = styled.div`
  font-size: ${theme.typography.fontSize.small};
  color: ${theme.colors.text.secondary};
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing(3)};
`;

const BookingCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(4)};
  box-shadow: ${theme.shadows.large};
  position: sticky;
  top: ${theme.spacing(12)};
`;

const PriceSection = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing(3)};
  padding-bottom: ${theme.spacing(3)};
  border-bottom: 2px solid ${theme.colors.border.light};
`;

const PriceLabel = styled.div`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing(1)};
`;

const PriceValue = styled.div`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.primary.main};
`;

const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing(2)};
  margin-bottom: ${theme.spacing(3)};
`;

const InfoItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing(1.5)};
  background: ${theme.colors.background.default};
  border-radius: ${theme.borderRadius.medium};
`;

const InfoLabel = styled.span`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.normal};
`;

const InfoValue = styled.span`
  color: ${theme.colors.text.primary};
  font-weight: ${theme.typography.fontWeight.semibold};
  font-size: ${theme.typography.fontSize.normal};
`;

const BookButton = styled(motion.button)`
  width: 100%;
  padding: ${theme.spacing(2)};
  background: ${theme.colors.primary.main};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.bold};
  cursor: pointer;
  transition: background ${theme.transitions.normal};
  margin-bottom: ${theme.spacing(2)};

  &:hover {
    background: ${theme.colors.primary.dark};
  }
`;

const BackButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: ${theme.spacing(1)};
  padding: ${theme.spacing(1.5)} ${theme.spacing(3)};
  background: transparent;
  color: ${theme.colors.text.inverse};
  border: 2px solid ${theme.colors.text.inverse};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.normal};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: pointer;
  position: absolute;
  top: ${theme.spacing(12)};
  left: ${theme.spacing(3)};
  z-index: 10;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: ${theme.colors.text.inverse};
    color: ${theme.colors.text.primary};
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
  gap: ${theme.spacing(2)};
`;

const Spinner = styled(motion.div)`
  width: 60px;
  height: 60px;
  border: 4px solid ${theme.colors.border.light};
  border-top-color: ${theme.colors.primary.main};
  border-radius: 50%;
`;

const DifficultyBadge = styled.div<{ $level: string }>`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing(0.5)};
  padding: ${theme.spacing(0.75)} ${theme.spacing(2)};
  background: ${({ $level }) => {
    if ($level === 'EASY') return theme.colors.secondary.main;
    if ($level === 'MODERATE') return theme.colors.warning.main;
    return theme.colors.error.main;
  }};
  color: ${theme.colors.text.inverse};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.normal};
  font-weight: ${theme.typography.fontWeight.semibold};
`;

const TripDetailsPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchTripDetails();
    }
  }, [slug]);

  const fetchTripDetails = async () => {
    try {
      setLoading(true);
      const data = await tripService.getTripBySlug(slug!);
      setTrip(data);
    } catch (error) {
      console.error('Failed to fetch trip details:', error);
      toast.error('Trip not found');
      navigate('/trips');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = () => {
    toast.success('Booking feature coming soon!');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <PageContainer>
        <LoadingContainer>
          <Spinner
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <p>Loading trip details...</p>
        </LoadingContainer>
      </PageContainer>
    );
  }

  if (!trip) {
    return null;
  }

  return (
    <PageContainer>
      <HeroImage
        $imageUrl={trip.featuredImageUrl || 'https://via.placeholder.com/1920x500?text=Trip+Image'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <BackButton
          onClick={() => navigate('/trips')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Back to Trips
        </BackButton>
        <HeroContent>
          <TripTitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {trip.title}
          </TripTitle>
          <TripMeta
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <MetaItem>
              ⏱️ {trip.durationDays}D/{trip.durationNights}N
            </MetaItem>
            <MetaItem>👥 Max {trip.maxCapacity} People</MetaItem>
            <MetaItem>🏷️ {trip.category.name}</MetaItem>
            <DifficultyBadge $level={trip.difficultyLevel}>
              {trip.difficultyLevel.charAt(0) + trip.difficultyLevel.slice(1).toLowerCase()}
            </DifficultyBadge>
            {trip.isFeatured && <MetaItem>⭐ Featured</MetaItem>}
          </TripMeta>
        </HeroContent>
      </HeroImage>

      <ContentSection>
        <MainContent>
          <SectionTitle>📖 About This Trip</SectionTitle>
          <Description>{trip.description}</Description>

          <SectionTitle>📍 Destinations Covered</SectionTitle>
          <DestinationsGrid>
            {trip.destinations.map((dest, index) => (
              <DestinationCard
                key={dest.destinationId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <span style={{ fontSize: '2.4rem' }}>📍</span>
                <DestinationInfo>
                  <DestinationName>{dest.name}</DestinationName>
                  <DestinationLocation>
                    {dest.state}, {dest.country}
                  </DestinationLocation>
                </DestinationInfo>
              </DestinationCard>
            ))}
          </DestinationsGrid>
        </MainContent>

        <Sidebar>
          <BookingCard
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <PriceSection>
              <PriceLabel>Starting from</PriceLabel>
              <PriceValue>{formatPrice(trip.pricePerPerson)}</PriceValue>
              <div style={{ fontSize: '1.2rem', color: theme.colors.text.secondary, marginTop: '0.5rem' }}>
                per person
              </div>
            </PriceSection>

            <InfoList>
              <InfoItem>
                <InfoLabel>Duration</InfoLabel>
                <InfoValue>{trip.durationDays} Days / {trip.durationNights} Nights</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Max Group Size</InfoLabel>
                <InfoValue>{trip.maxCapacity} People</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Min Group Size</InfoLabel>
                <InfoValue>{trip.minCapacity} People</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Difficulty</InfoLabel>
                <InfoValue>{trip.difficultyLevel}</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Trip Type</InfoLabel>
                <InfoValue>{trip.tripType.replace('_', ' ')}</InfoValue>
              </InfoItem>
            </InfoList>

            <BookButton
              onClick={handleBooking}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Book Now
            </BookButton>
            <p style={{ textAlign: 'center', fontSize: '1.2rem', color: theme.colors.text.secondary }}>
              🛡️ Flexible cancellation available
            </p>
          </BookingCard>
        </Sidebar>
      </ContentSection>
    </PageContainer>
  );
};

export default TripDetailsPage;

