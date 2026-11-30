/**
 * About Page
 * Company information and team
 */
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';

const PageContainer = styled.div`
  min-height: 100vh;
  padding-top: ${theme.spacing(10)};
  background: ${theme.colors.background.default};
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: ${theme.spacing(12)} ${theme.spacing(3)};
  text-align: center;
`;

const HeroTitle = styled(motion.h1)`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.inverse};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 5.6rem;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: ${theme.typography.fontSize.large};
  color: rgba(255, 255, 255, 0.9);
  max-width: 800px;
  margin: 0 auto;
  line-height: ${theme.typography.lineHeight.relaxed};
`;

const ContentSection = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing(10)} ${theme.spacing(3)};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  text-align: center;
  margin-bottom: ${theme.spacing(6)};
`;

const StoryText = styled.p`
  font-size: ${theme.typography.fontSize.large};
  line-height: ${theme.typography.lineHeight.relaxed};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing(3)};
  text-align: center;
  max-width: 900px;
  margin: 0 auto ${theme.spacing(3)};
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${theme.spacing(4)};
  margin-top: ${theme.spacing(6)};
`;

const ValueCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(4)};
  text-align: center;
  box-shadow: ${theme.shadows.medium};
`;

const ValueIcon = styled.div`
  font-size: 5rem;
  margin-bottom: ${theme.spacing(2)};
`;

const ValueTitle = styled.h3`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};
`;

const ValueDescription = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

const TeamSection = styled.section`
  background: ${theme.colors.background.paper};
  padding: ${theme.spacing(10)} ${theme.spacing(3)};
`;

const TeamGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${theme.spacing(4)};
`;

const TeamMemberCard = styled(motion.div)`
  text-align: center;
  background: ${theme.colors.background.default};
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(4)};
  box-shadow: ${theme.shadows.small};
`;

const MemberAvatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.secondary.main} 100%);
  margin: 0 auto ${theme.spacing(3)};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 6rem;
  box-shadow: ${theme.shadows.medium};
`;

const MemberName = styled.h4`
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(1)};
`;

const MemberRole = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.primary.main};
  font-weight: ${theme.typography.fontWeight.semibold};
`;

const values = [
  {
    icon: '🎯',
    title: 'Passion for Travel',
    description: 'We love what we do and it shows in every trip we organize.',
  },
  {
    icon: '🤝',
    title: 'Customer First',
    description: 'Your satisfaction is our top priority. Always.',
  },
  {
    icon: '🌱',
    title: 'Sustainable Tourism',
    description: 'We care about the environment and local communities.',
  },
  {
    icon: '⚡',
    title: 'Innovation',
    description: 'Always finding new ways to make travel better.',
  },
];

const team = [
  { name: 'Raj Kumar', role: 'Founder & CEO', avatar: '👨‍💼' },
  { name: 'Priya Singh', role: 'Head of Operations', avatar: '👩‍💼' },
  { name: 'Amit Patel', role: 'Travel Expert', avatar: '👨‍✈️' },
  { name: 'Sneha Reddy', role: 'Customer Success', avatar: '👩‍💻' },
];

const AboutPage = () => {
  return (
    <PageContainer>
      <HeroSection>
        <HeroTitle
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Travulaa
        </HeroTitle>
        <HeroSubtitle
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Your trusted travel companion for unforgettable adventures across the globe
        </HeroSubtitle>
      </HeroSection>

      <ContentSection>
        <SectionTitle>Our Story</SectionTitle>
        <StoryText>
          Travulaa was born from a simple idea: travel should be accessible, enjoyable, and memorable for everyone. Founded in 2020, we've grown from a small startup to a trusted name in travel, helping thousands of travelers explore amazing destinations.
        </StoryText>
        <StoryText>
          We believe that travel is not just about visiting places, it's about creating memories, experiencing cultures, and connecting with people. That's why we carefully craft each trip to ensure you get the best experience possible.
        </StoryText>

        <SectionTitle style={{ marginTop: theme.spacing(10) }}>Our Values</SectionTitle>
        <ValuesGrid>
          {values.map((value, index) => (
            <ValueCard
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <ValueIcon>{value.icon}</ValueIcon>
              <ValueTitle>{value.title}</ValueTitle>
              <ValueDescription>{value.description}</ValueDescription>
            </ValueCard>
          ))}
        </ValuesGrid>
      </ContentSection>

      <TeamSection>
        <SectionTitle>Meet Our Team</SectionTitle>
        <TeamGrid>
          {team.map((member, index) => (
            <TeamMemberCard
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ y: -10 }}
            >
              <MemberAvatar>{member.avatar}</MemberAvatar>
              <MemberName>{member.name}</MemberName>
              <MemberRole>{member.role}</MemberRole>
            </TeamMemberCard>
          ))}
        </TeamGrid>
      </TeamSection>
    </PageContainer>
  );
};

export default AboutPage;

