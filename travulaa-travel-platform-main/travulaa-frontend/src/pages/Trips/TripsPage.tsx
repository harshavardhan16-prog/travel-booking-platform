import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { theme } from '../../styles/theme';
import { Trip, TripType } from '../../types/trip.types';
import { tripService } from '../../services/tripService';
import { TripCard } from '../../components/common/TripCard/TripCard';
import toast from 'react-hot-toast';

const TripsContainer = styled.div`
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
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 4.8rem;
  }
`;

const Subtitle = styled(motion.p)`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.large};
  max-width: 600px;
  margin: 0 auto;
`;

const FilterSection = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing(2)};
  justify-content: center;
  margin-bottom: ${theme.spacing(4)};
  padding: ${theme.spacing(3)};
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  box-shadow: ${theme.shadows.small};
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 300px;
  padding: ${theme.spacing(1.5)} ${theme.spacing(2)};
  border: 2px solid ${theme.colors.border.light};
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.normal};
  transition: border ${theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary.main};
  }

  &::placeholder {
    color: ${theme.colors.text.disabled};
  }
`;

const FilterButton = styled(motion.button)<{ $active?: boolean }>`
  padding: ${theme.spacing(1.5)} ${theme.spacing(3)};
  border: 2px solid
    ${({ $active }) => ($active ? theme.colors.primary.main : theme.colors.border.light)};
  background: ${({ $active }) => ($active ? theme.colors.primary.main : 'transparent')};
  color: ${({ $active }) =>
    $active ? theme.colors.text.inverse : theme.colors.text.primary};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.normal};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.transitions.fast};

  &:hover {
    background: ${({ $active }) =>
      $active ? theme.colors.primary.dark : theme.colors.primary.main};
    color: ${theme.colors.text.inverse};
    border-color: ${theme.colors.primary.main};
  }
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

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: ${theme.spacing(2)};
`;

const Spinner = styled(motion.div)`
  width: 60px;
  height: 60px;
  border: 4px solid ${theme.colors.border.light};
  border-top-color: ${theme.colors.primary.main};
  border-radius: 50%;
`;

const LoadingText = styled.p`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.large};
`;

const EmptyState = styled(motion.div)`
  text-align: center;
  padding: ${theme.spacing(8)} ${theme.spacing(3)};
`;

const EmptyIcon = styled.div`
  font-size: 8rem;
  margin-bottom: ${theme.spacing(3)};
`;

const EmptyTitle = styled.h3`
  font-size: ${theme.typography.fontSize.xlarge};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};
`;

const EmptyDescription = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
  max-width: 500px;
  margin: 0 auto;
`;

const StatsSection = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing(4)};
  margin-bottom: ${theme.spacing(4)};
  flex-wrap: wrap;
`;

const StatCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  padding: ${theme.spacing(2)} ${theme.spacing(3)};
  border-radius: ${theme.borderRadius.medium};
  box-shadow: ${theme.shadows.small};
  text-align: center;
`;

const StatValue = styled.div`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.primary.main};
`;

const StatLabel = styled.div`
  font-size: ${theme.typography.fontSize.small};
  color: ${theme.colors.text.secondary};
  margin-top: ${theme.spacing(0.5)};
`;

const TripsPage = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [filteredTrips, setFilteredTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<TripType | 'ALL'>('ALL');

  // Fetch trips on mount
  useEffect(() => {
    fetchTrips();
  }, []);

  // Filter trips when search or type changes
  useEffect(() => {
    filterTrips();
  }, [searchTerm, selectedType, trips]);

  const fetchTrips = async () => {
    try {
      setLoading(true);
      const data = await tripService.getAllTrips();
      setTrips(data);
      toast.success(`Loaded ${data.length} trips successfully!`);
    } catch (error) {
      console.error('Failed to fetch trips:', error);
      toast.error('Failed to load trips. Please try again.');
      setTrips([]);
    } finally {
      setLoading(false);
    }
  };

  const filterTrips = () => {
    let filtered = trips;

    // Filter by type
    if (selectedType !== 'ALL') {
      filtered = filtered.filter((trip) => trip.tripType === selectedType);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (trip) =>
          trip.title.toLowerCase().includes(term) ||
          trip.description.toLowerCase().includes(term) ||
          trip.destinations.some((dest) => dest.name.toLowerCase().includes(term))
      );
    }

    setFilteredTrips(filtered);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleTypeFilter = (type: TripType | 'ALL') => {
    setSelectedType(type);
  };

  if (loading) {
    return (
      <TripsContainer>
        <LoadingContainer>
          <Spinner
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <LoadingText>Loading amazing trips...</LoadingText>
        </LoadingContainer>
      </TripsContainer>
    );
  }

  return (
    <TripsContainer>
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
          Explore Amazing Trips
        </Title>
        <Subtitle
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Discover your next adventure from our curated collection of trips
        </Subtitle>
      </HeaderSection>

      <StatsSection
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <StatCard whileHover={{ scale: 1.05 }}>
          <StatValue>{trips.length}</StatValue>
          <StatLabel>Total Trips</StatLabel>
        </StatCard>
        <StatCard whileHover={{ scale: 1.05 }}>
          <StatValue>{trips.filter((t) => t.isFeatured).length}</StatValue>
          <StatLabel>Featured</StatLabel>
        </StatCard>
        <StatCard whileHover={{ scale: 1.05 }}>
          <StatValue>
            {new Set(trips.flatMap((t) => t.destinations.map((d) => d.name))).size}
          </StatValue>
          <StatLabel>Destinations</StatLabel>
        </StatCard>
      </StatsSection>

      <FilterSection
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <SearchInput
          type="text"
          placeholder="🔍 Search trips, destinations..."
          value={searchTerm}
          onChange={handleSearch}
        />
        <FilterButton
          $active={selectedType === 'ALL'}
          onClick={() => handleTypeFilter('ALL')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          All Trips
        </FilterButton>
        <FilterButton
          $active={selectedType === TripType.WEEKEND}
          onClick={() => handleTypeFilter(TripType.WEEKEND)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Weekend
        </FilterButton>
        <FilterButton
          $active={selectedType === TripType.ONE_DAY}
          onClick={() => handleTypeFilter(TripType.ONE_DAY)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          One Day
        </FilterButton>
        <FilterButton
          $active={selectedType === TripType.CUSTOM}
          onClick={() => handleTypeFilter(TripType.CUSTOM)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Custom
        </FilterButton>
      </FilterSection>

      <AnimatePresence mode="wait">
        {filteredTrips.length === 0 ? (
          <EmptyState
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <EmptyIcon>🔍</EmptyIcon>
            <EmptyTitle>No trips found</EmptyTitle>
            <EmptyDescription>
              Try adjusting your search or filters to find what you're looking for.
            </EmptyDescription>
          </EmptyState>
        ) : (
          <TripsGrid
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredTrips.map((trip, index) => (
              <TripCard key={trip.tripId} trip={trip} index={index} />
            ))}
          </TripsGrid>
        )}
      </AnimatePresence>
    </TripsContainer>
  );
};

export default TripsPage;
