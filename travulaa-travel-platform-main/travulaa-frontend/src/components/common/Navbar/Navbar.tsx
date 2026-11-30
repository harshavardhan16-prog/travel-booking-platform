import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { theme } from '@/styles/theme';
import { useAuth } from '@/contexts/AuthContext';

const Nav = styled(motion.nav)<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${theme.zIndex.fixed};
  padding: ${(props) => (props.$scrolled ? '1.5rem 0' : '2.5rem 0')};
  background: ${(props) =>
    props.$scrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent'};
  backdrop-filter: ${(props) => (props.$scrolled ? 'blur(10px)' : 'none')};
  box-shadow: ${(props) => (props.$scrolled ? theme.shadows.md : 'none')};
  transition: all 0.3s ease-in-out;
`;

const NavContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: 0 2rem;
  }
`;

const Logo = styled(Link)<{ $scrolled: boolean }>`
  font-size: 2.8rem;
  font-weight: 700;
  color: ${(props) =>
    props.$scrolled ? theme.colors.primary.main : 'white'};
  text-decoration: none;
  transition: ${theme.transitions.default};

  &:hover {
    transform: scale(1.05);
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 4rem;
  align-items: center;

  @media (max-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const NavLink = styled(Link)<{ $scrolled: boolean }>`
  font-size: 1.6rem;
  font-weight: 500;
  color: ${(props) =>
    props.$scrolled ? theme.colors.text.primary : 'white'};
  text-decoration: none;
  transition: ${theme.transitions.default};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${theme.colors.primary.main};
    transition: ${theme.transitions.default};
  }

  &:hover::after {
    width: 100%;
  }

  &:hover {
    color: ${theme.colors.primary.main};
  }
`;

const LoginButton = styled(motion.button)<{ $scrolled: boolean }>`
  padding: 1rem 2.5rem;
  font-size: 1.6rem;
  font-weight: 600;
  background: ${(props) =>
    props.$scrolled ? theme.colors.primary.main : 'white'};
  color: ${(props) =>
    props.$scrolled ? 'white' : theme.colors.primary.main};
  border: none;
  border-radius: 3rem;
  cursor: pointer;
  transition: ${theme.transitions.default};

  &:hover {
    transform: scale(1.05);
    box-shadow: ${theme.shadows.lg};
  }
`;

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const UserName = styled.span<{ $scrolled: boolean }>`
  font-size: 1.6rem;
  font-weight: 500;
  color: ${(props) =>
    props.$scrolled ? theme.colors.text.primary : 'white'};
`;

const LogoutButton = styled(motion.button)<{ $scrolled: boolean }>`
  padding: 1rem 2.5rem;
  font-size: 1.6rem;
  font-weight: 600;
  background: ${(props) =>
    props.$scrolled ? theme.colors.error.main : 'rgba(220, 38, 38, 0.9)'};
  color: white;
  border: none;
  border-radius: 3rem;
  cursor: pointer;
  transition: ${theme.transitions.default};

  &:hover {
    transform: scale(1.05);
    box-shadow: ${theme.shadows.lg};
  }
`;

const DashboardButton = styled(motion.button)<{ $scrolled: boolean }>`
  padding: 1rem 2.5rem;
  font-size: 1.6rem;
  font-weight: 600;
  background: ${(props) =>
    props.$scrolled ? theme.colors.success.main : 'rgba(22, 163, 74, 0.9)'};
  color: white;
  border: none;
  border-radius: 3rem;
  cursor: pointer;
  transition: ${theme.transitions.default};

  &:hover {
    transform: scale(1.05);
    box-shadow: ${theme.shadows.lg};
  }
`;

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDashboard = () => {
    if (isAdmin()) {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <Nav $scrolled={scrolled}>
      <NavContainer>
        <Logo to="/" $scrolled={scrolled}>
          Travulaa 🌍
        </Logo>

        <NavLinks>
          <NavLink to="/" $scrolled={scrolled}>
            Home
          </NavLink>
          <NavLink to="/trips" $scrolled={scrolled}>
            Trips
          </NavLink>
          <NavLink to="/custom-trip" $scrolled={scrolled}>
            Custom Trip
          </NavLink>
          <NavLink to="/gallery" $scrolled={scrolled}>
            Gallery
          </NavLink>
          <NavLink to="/blog" $scrolled={scrolled}>
            Blog
          </NavLink>
          <NavLink to="/about" $scrolled={scrolled}>
            About
          </NavLink>
        </NavLinks>

        {isAuthenticated ? (
          <UserMenu>
            <UserName $scrolled={scrolled}>
              Hi, {user?.firstName}! 👋
            </UserName>
            <DashboardButton
              $scrolled={scrolled}
              onClick={handleDashboard}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isAdmin() ? 'Admin' : 'Dashboard'}
            </DashboardButton>
            <LogoutButton
              $scrolled={scrolled}
              onClick={handleLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Logout
            </LogoutButton>
          </UserMenu>
        ) : (
          <LoginButton
            $scrolled={scrolled}
            onClick={() => navigate('/login')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </LoginButton>
        )}
      </NavContainer>
    </Nav>
  );
};

export default Navbar;

