/**
 * Privacy Policy Page
 */
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';

const PageContainer = styled.div`
  min-height: 100vh;
  padding: ${theme.spacing(12)} ${theme.spacing(3)} ${theme.spacing(6)};
  background: ${theme.colors.background.default};
`;

const ContentWrapper = styled.div`
  max-width: 900px;
  margin: 0 auto;
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(6)};
  box-shadow: ${theme.shadows.medium};
`;

const Title = styled(motion.h1)`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};
`;

const LastUpdated = styled.p`
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing(4)};
  font-style: italic;
`;

const Section = styled.section`
  margin-bottom: ${theme.spacing(4)};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.typography.fontSize.xlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};
`;

const Paragraph = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  line-height: ${theme.typography.lineHeight.relaxed};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing(2)};
`;

const List = styled.ul`
  padding-left: ${theme.spacing(4)};
  margin-bottom: ${theme.spacing(2)};
`;

const ListItem = styled.li`
  font-size: ${theme.typography.fontSize.normal};
  line-height: ${theme.typography.lineHeight.relaxed};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing(1)};
`;

const PrivacyPage = () => {
  return (
    <PageContainer>
      <ContentWrapper>
        <Title
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Privacy Policy
        </Title>
        <LastUpdated>Last Updated: November 18, 2024</LastUpdated>

        <Section>
          <SectionTitle>1. Information We Collect</SectionTitle>
          <Paragraph>
            We collect information that you provide directly to us, including:
          </Paragraph>
          <List>
            <ListItem>Name, email address, phone number</ListItem>
            <ListItem>Payment and billing information</ListItem>
            <ListItem>Travel preferences and requirements</ListItem>
            <ListItem>Booking history and feedback</ListItem>
            <ListItem>Communication preferences</ListItem>
          </List>
        </Section>

        <Section>
          <SectionTitle>2. How We Use Your Information</SectionTitle>
          <Paragraph>
            We use the collected information for:
          </Paragraph>
          <List>
            <ListItem>Processing bookings and payments</ListItem>
            <ListItem>Sending booking confirmations and updates</ListItem>
            <ListItem>Providing customer support</ListItem>
            <ListItem>Improving our services</ListItem>
            <ListItem>Marketing communications (with your consent)</ListItem>
            <ListItem>Complying with legal obligations</ListItem>
          </List>
        </Section>

        <Section>
          <SectionTitle>3. Information Sharing</SectionTitle>
          <Paragraph>
            We may share your information with:
          </Paragraph>
          <List>
            <ListItem>Service providers (hotels, transport, tour operators)</ListItem>
            <ListItem>Payment processors</ListItem>
            <ListItem>Legal authorities when required by law</ListItem>
            <ListItem>Third-party analytics services</ListItem>
          </List>
          <Paragraph>
            We never sell your personal information to third parties.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>4. Data Security</SectionTitle>
          <Paragraph>
            We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. This includes SSL encryption for all transactions.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>5. Cookies and Tracking</SectionTitle>
          <Paragraph>
            We use cookies and similar tracking technologies to:
          </Paragraph>
          <List>
            <ListItem>Remember your preferences</ListItem>
            <ListItem>Analyze site traffic and usage</ListItem>
            <ListItem>Improve user experience</ListItem>
            <ListItem>Deliver personalized content</ListItem>
          </List>
          <Paragraph>
            You can control cookie settings through your browser preferences.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>6. Your Rights</SectionTitle>
          <Paragraph>
            You have the right to:
          </Paragraph>
          <List>
            <ListItem>Access your personal data</ListItem>
            <ListItem>Correct inaccurate information</ListItem>
            <ListItem>Request deletion of your data</ListItem>
            <ListItem>Opt-out of marketing communications</ListItem>
            <ListItem>Data portability</ListItem>
            <ListItem>Lodge a complaint with authorities</ListItem>
          </List>
        </Section>

        <Section>
          <SectionTitle>7. Data Retention</SectionTitle>
          <Paragraph>
            We retain your personal data for as long as necessary to fulfill the purposes outlined in this privacy policy, unless a longer retention period is required by law.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>8. Children's Privacy</SectionTitle>
          <Paragraph>
            Our services are not directed to individuals under 18. We do not knowingly collect personal information from children.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>9. International Data Transfers</SectionTitle>
          <Paragraph>
            Your information may be transferred and maintained on servers located outside your country. We ensure appropriate safeguards are in place for such transfers.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>10. Changes to Privacy Policy</SectionTitle>
          <Paragraph>
            We may update this privacy policy from time to time. We will notify you of significant changes via email or through prominent notice on our website.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>11. Contact Us</SectionTitle>
          <Paragraph>
            For questions about this privacy policy or your personal data:
          </Paragraph>
          <List>
            <ListItem>Email: privacy@travulaa.com</ListItem>
            <ListItem>Phone: +91 98765 43210</ListItem>
            <ListItem>Address: 123 Travel Street, Mumbai, Maharashtra 400001</ListItem>
          </List>
        </Section>
      </ContentWrapper>
    </PageContainer>
  );
};

export default PrivacyPage;

