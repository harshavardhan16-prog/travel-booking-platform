/**
 * User Dashboard
 * Main dashboard for logged-in users
 */
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { theme } from '../../styles/theme';
import { Link } from 'react-router-dom';

const Container = styled.div`
  min-height: 100vh;
  padding: 120px ${theme.spacing(3)} ${theme.spacing(8)};
  background: ${theme.colors.background.default};
`;

const DashboardGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const WelcomeCard = styled(motion.div)`
  background: linear-gradient(135deg, ${theme.colors.primary.main}, ${theme.colors.secondary.main});
  color: white;
  padding: ${theme.spacing(6)};
  border-radius: ${theme.borderRadius.large};
  margin-bottom: ${theme.spacing(4)};
  box-shadow: ${theme.shadows.medium};
`;

const WelcomeTitle = styled.h1`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  margin-bottom: ${theme.spacing(2)};
`;

const WelcomeText = styled.p`
  font-size: ${theme.typography.fontSize.large};
  opacity: 0.9;
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${theme.spacing(3)};
  margin-bottom: ${theme.spacing(4)};
`;

const DashboardCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  padding: ${theme.spacing(4)};
  border-radius: ${theme.borderRadius.large};
  box-shadow: ${theme.shadows.small};
  cursor: pointer;
  transition: all ${theme.transitions.normal};

  &:hover {
    box-shadow: ${theme.shadows.medium};
    transform: translateY(-4px);
  }
`;

const CardIcon = styled.div`
  font-size: 48px;
  margin-bottom: ${theme.spacing(2)};
`;

const CardTitle = styled.h3`
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(1)};
`;

const CardDescription = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
`;

const QuickStats = styled.div`
  background: ${theme.colors.background.paper};
  padding: ${theme.spacing(4)};
  border-radius: ${theme.borderRadius.large};
  box-shadow: ${theme.shadows.small};
`;

const StatsTitle = styled.h2`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(3)};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing(3)};
`;

const StatItem = styled.div`
  text-align: center;
  padding: ${theme.spacing(3)};
  background: ${theme.colors.background.default};
  border-radius: ${theme.borderRadius.medium};
`;

const StatValue = styled.div`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.primary.main};
  margin-bottom: ${theme.spacing(1)};
`;

const StatLabel = styled.div`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
`;

const DashboardPage = () => {
  const { user } = useAuth();

  const dashboardItems = [
    {
      icon: '📅',
      title: 'My Bookings',
      description: 'View and manage your trip bookings',
      link: '/dashboard/bookings',
    },
    {
      icon: '❤️',
      title: 'Wishlist',
      description: 'Trips you want to explore',
      link: '/dashboard/wishlist',
    },
    {
      icon: '👤',
      title: 'My Profile',
      description: 'Update your personal information',
      link: '/dashboard/profile',
    },
    {
      icon: '⭐',
      title: 'My Reviews',
      description: 'Reviews you\'ve written',
      link: '/dashboard/reviews',
    },
  ];

  return (
    <Container>
      <DashboardGrid>
        <WelcomeCard
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <WelcomeTitle>Welcome back, {user?.firstName}! 👋</WelcomeTitle>
          <WelcomeText>
            Ready for your next adventure? Explore amazing destinations and book your dream trip.
          </WelcomeText>
        </WelcomeCard>

        <CardsGrid>
          {dashboardItems.map((item, index) => (
            <DashboardCard
              key={index}
              as={Link}
              to={item.link}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <CardIcon>{item.icon}</CardIcon>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </DashboardCard>
          ))}
        </CardsGrid>

        <QuickStats>
          <StatsTitle>Your Activity</StatsTitle>
          <StatsGrid>
            <StatItem>
              <StatValue>0</StatValue>
              <StatLabel>Active Bookings</StatLabel>
            </StatItem>
            <StatItem>
              <StatValue>0</StatValue>
              <StatLabel>Completed Trips</StatLabel>
            </StatItem>
            <StatItem>
              <StatValue>0</StatValue>
              <StatLabel>Wishlist Items</StatLabel>
            </StatItem>
            <StatItem>
              <StatValue>0</StatValue>
              <StatLabel>Reviews Written</StatLabel>
            </StatItem>
          </StatsGrid>
        </QuickStats>
      </DashboardGrid>
    </Container>
  );
};

export default DashboardPage;

