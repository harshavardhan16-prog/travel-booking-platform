/**
 * Admin Dashboard
 * Main dashboard for administrators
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

const AdminGrid = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const HeaderCard = styled(motion.div)`
  background: linear-gradient(135deg, #1e3a8a, #3b82f6);
  color: white;
  padding: ${theme.spacing(6)};
  border-radius: ${theme.borderRadius.large};
  margin-bottom: ${theme.spacing(4)};
  box-shadow: ${theme.shadows.medium};
`;

const HeaderTitle = styled.h1`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  margin-bottom: ${theme.spacing(2)};
`;

const HeaderText = styled.p`
  font-size: ${theme.typography.fontSize.large};
  opacity: 0.9;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${theme.spacing(3)};
  margin-bottom: ${theme.spacing(4)};
`;

const StatCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  padding: ${theme.spacing(4)};
  border-radius: ${theme.borderRadius.large};
  box-shadow: ${theme.shadows.small};
`;

const StatIcon = styled.div`
  font-size: 40px;
  margin-bottom: ${theme.spacing(2)};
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

const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${theme.spacing(3)};
`;

const ActionCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  padding: ${theme.spacing(4)};
  border-radius: ${theme.borderRadius.large};
  box-shadow: ${theme.shadows.small};
  cursor: pointer;
  text-decoration: none;
  color: inherit;
  display: block;
  transition: all ${theme.transitions.normal};

  &:hover {
    box-shadow: ${theme.shadows.medium};
    transform: translateY(-4px);
  }
`;

const ActionIcon = styled.div`
  font-size: 48px;
  margin-bottom: ${theme.spacing(2)};
`;

const ActionTitle = styled.h3`
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(1)};
`;

const ActionDescription = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: ${theme.spacing(4)} 0 ${theme.spacing(3)};
`;

const AdminDashboard = () => {
  const { user } = useAuth();

  const stats = [
    { icon: '🌍', value: '24', label: 'Total Trips' },
    { icon: '📅', value: '156', label: 'Active Bookings' },
    { icon: '👥', value: '1,234', label: 'Total Users' },
    { icon: '💰', value: '₹12.5L', label: 'Total Revenue' },
  ];

  const adminActions = [
    {
      icon: '🗺️',
      title: 'Manage Trips',
      description: 'Create, edit, and manage all trips',
      link: '/admin/trips',
    },
    {
      icon: '📊',
      title: 'View Bookings',
      description: 'Monitor and manage all bookings',
      link: '/admin/bookings',
    },
    {
      icon: '👤',
      title: 'User Management',
      description: 'Manage user accounts and permissions',
      link: '/admin/users',
    },
    {
      icon: '📝',
      title: 'Custom Requests',
      description: 'Review custom trip requests',
      link: '/admin/requests',
    },
    {
      icon: '⭐',
      title: 'Reviews',
      description: 'Manage user reviews and ratings',
      link: '/admin/reviews',
    },
    {
      icon: '📸',
      title: 'Gallery',
      description: 'Manage photo gallery',
      link: '/admin/gallery',
    },
    {
      icon: '📰',
      title: 'Blogs',
      description: 'Create and manage blog posts',
      link: '/admin/blogs',
    },
    {
      icon: '📈',
      title: 'Analytics',
      description: 'View detailed analytics and reports',
      link: '/admin/analytics',
    },
  ];

  return (
    <Container>
      <AdminGrid>
        <HeaderCard
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <HeaderTitle>Admin Dashboard 👨‍💼</HeaderTitle>
          <HeaderText>
            Welcome, {user?.firstName}! Manage your travel platform effectively.
          </HeaderText>
        </HeaderCard>

        <SectionTitle>Quick Stats</SectionTitle>
        <StatsGrid>
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <StatIcon>{stat.icon}</StatIcon>
              <StatValue>{stat.value}</StatValue>
              <StatLabel>{stat.label}</StatLabel>
            </StatCard>
          ))}
        </StatsGrid>

        <SectionTitle>Management Tools</SectionTitle>
        <ActionsGrid>
          {adminActions.map((action, index) => (
            <ActionCard
              key={index}
              as={Link}
              to={action.link}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <ActionIcon>{action.icon}</ActionIcon>
              <ActionTitle>{action.title}</ActionTitle>
              <ActionDescription>{action.description}</ActionDescription>
            </ActionCard>
          ))}
        </ActionsGrid>
      </AdminGrid>
    </Container>
  );
};

export default AdminDashboard;

