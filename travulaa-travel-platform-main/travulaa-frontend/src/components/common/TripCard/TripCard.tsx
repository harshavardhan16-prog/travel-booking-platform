/**
 * Trip Card Component
 * Animated trip card with hover effects
 */
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { Trip } from '../../../types/trip.types';
import { theme } from '../../../styles/theme';
import { useNavigate } from 'react-router-dom';

interface TripCardProps {
  trip: Trip;
  index?: number;
}

const CardContainer = styled(motion.div)`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  overflow: hidden;
  box-shadow: ${theme.shadows.medium};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    box-shadow: ${theme.shadows.large};
    transform: translateY(-8px);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 240px;
  overflow: hidden;
`;

const TripImage = styled(motion.img)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${theme.transitions.slow};

  ${CardContainer}:hover & {
    transform: scale(1.1);
  }
`;

const Badge = styled.div<{ $type: string }>`
  position: absolute;
  top: ${theme.spacing(2)};
  right: ${theme.spacing(2)};
  background: ${({ $type }) =>
    $type === 'featured' ? theme.colors.badge.featured : theme.colors.badge.new};
  color: ${theme.colors.text.inverse};
  padding: ${theme.spacing(0.5)} ${theme.spacing(1.5)};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.typography.fontSize.small};
  font-weight: ${theme.typography.fontWeight.semibold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const DifficultyBadge = styled.div<{ $level: string }>`
  position: absolute;
  bottom: ${theme.spacing(2)};
  left: ${theme.spacing(2)};
  background: ${({ $level }) => {
    if ($level === 'EASY') return theme.colors.secondary.main;
    if ($level === 'MODERATE') return theme.colors.warning.main;
    return theme.colors.error.main;
  }};
  color: ${theme.colors.text.inverse};
  padding: ${theme.spacing(0.5)} ${theme.spacing(1.5)};
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.small};
  font-weight: ${theme.typography.fontWeight.medium};
`;

const CardContent = styled.div`
  padding: ${theme.spacing(2.5)};
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const TripTitle = styled.h3`
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0 0 ${theme.spacing(1)} 0;
  line-height: ${theme.typography.lineHeight.tight};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const TripDescription = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.relaxed};
  margin: 0 0 ${theme.spacing(2)} 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
`;

const TripDetails = styled.div`
  display: flex;
  gap: ${theme.spacing(2)};
  margin-bottom: ${theme.spacing(2)};
  flex-wrap: wrap;
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing(0.5)};
  font-size: ${theme.typography.fontSize.small};
  color: ${theme.colors.text.secondary};
`;

const Icon = styled.span`
  font-size: ${theme.typography.fontSize.normal};
`;

const PriceSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: ${theme.spacing(2)};
  border-top: 1px solid ${theme.colors.border.light};
`;

const Price = styled.div`
  display: flex;
  flex-direction: column;
`;

const PriceLabel = styled.span`
  font-size: ${theme.typography.fontSize.small};
  color: ${theme.colors.text.secondary};
`;

const PriceValue = styled.span`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.primary.main};
`;

const BookButton = styled(motion.button)`
  background: ${theme.colors.primary.main};
  color: ${theme.colors.text.inverse};
  border: none;
  padding: ${theme.spacing(1)} ${theme.spacing(2.5)};
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.normal};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: pointer;
  transition: background ${theme.transitions.fast};

  &:hover {
    background: ${theme.colors.primary.dark};
  }
`;

const DestinationTags = styled.div`
  display: flex;
  gap: ${theme.spacing(1)};
  flex-wrap: wrap;
  margin-bottom: ${theme.spacing(1.5)};
`;

const DestinationTag = styled.span`
  background: ${theme.colors.background.default};
  color: ${theme.colors.text.secondary};
  padding: ${theme.spacing(0.5)} ${theme.spacing(1)};
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.small};
  display: flex;
  align-items: center;
  gap: ${theme.spacing(0.5)};
`;

export const TripCard: React.FC<TripCardProps> = ({ trip, index = 0 }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/trips/${trip.slug}`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <CardContainer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      onClick={handleCardClick}
    >
      <ImageContainer>
        <TripImage
          src={trip.featuredImageUrl || 'https://via.placeholder.com/400x240?text=Trip+Image'}
          alt={trip.title}
          loading="lazy"
        />
        {trip.isFeatured && <Badge $type="featured">⭐ Featured</Badge>}
        <DifficultyBadge $level={trip.difficultyLevel}>
          {trip.difficultyLevel.charAt(0) + trip.difficultyLevel.slice(1).toLowerCase()}
        </DifficultyBadge>
      </ImageContainer>

      <CardContent>
        <TripTitle>{trip.title}</TripTitle>

        <DestinationTags>
          {trip.destinations.slice(0, 2).map((dest) => (
            <DestinationTag key={dest.destinationId}>
              📍 {dest.name}
            </DestinationTag>
          ))}
          {trip.destinations.length > 2 && (
            <DestinationTag>+{trip.destinations.length - 2} more</DestinationTag>
          )}
        </DestinationTags>

        <TripDescription>{trip.shortDescription}</TripDescription>

        <TripDetails>
          <DetailItem>
            <Icon>⏱️</Icon>
            <span>
              {trip.durationDays}D/{trip.durationNights}N
            </span>
          </DetailItem>
          <DetailItem>
            <Icon>👥</Icon>
            <span>Max {trip.maxCapacity}</span>
          </DetailItem>
          <DetailItem>
            <Icon>🏷️</Icon>
            <span>{trip.category.name}</span>
          </DetailItem>
        </TripDetails>

        <PriceSection>
          <Price>
            <PriceLabel>Starting from</PriceLabel>
            <PriceValue>{formatPrice(trip.pricePerPerson)}</PriceValue>
          </Price>
          <BookButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/trips/${trip.slug}`);
            }}
          >
            View Details
          </BookButton>
        </PriceSection>
      </CardContent>
    </CardContainer>
  );
};

export default TripCard;

