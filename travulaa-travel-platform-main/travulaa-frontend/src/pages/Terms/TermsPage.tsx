/**
 * Terms & Conditions Page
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

const TermsPage = () => {
  return (
    <PageContainer>
      <ContentWrapper>
        <Title
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Terms & Conditions
        </Title>
        <LastUpdated>Last Updated: November 18, 2024</LastUpdated>

        <Section>
          <SectionTitle>1. Acceptance of Terms</SectionTitle>
          <Paragraph>
            By accessing and using Travulaa's services, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our services.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>2. Booking and Payment</SectionTitle>
          <Paragraph>
            All bookings are subject to availability and confirmation. Payment terms:
          </Paragraph>
          <List>
            <ListItem>Full payment is required at the time of booking</ListItem>
            <ListItem>All prices are in Indian Rupees (INR) unless otherwise stated</ListItem>
            <ListItem>Prices are subject to change without prior notice</ListItem>
            <ListItem>Payment can be made through approved payment gateways only</ListItem>
          </List>
        </Section>

        <Section>
          <SectionTitle>3. Cancellation Policy</SectionTitle>
          <Paragraph>
            Cancellation charges apply as follows:
          </Paragraph>
          <List>
            <ListItem>30+ days before departure: 10% of total booking amount</ListItem>
            <ListItem>15-30 days before departure: 50% of total booking amount</ListItem>
            <ListItem>Less than 15 days: 100% of total booking amount (No refund)</ListItem>
            <ListItem>No-show: 100% of total booking amount</ListItem>
          </List>
        </Section>

        <Section>
          <SectionTitle>4. Travel Insurance</SectionTitle>
          <Paragraph>
            While basic travel insurance is included in our packages, we strongly recommend purchasing comprehensive travel insurance covering medical expenses, trip cancellations, lost luggage, and other unforeseen circumstances.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>5. User Responsibilities</SectionTitle>
          <List>
            <ListItem>Valid identification and travel documents must be carried</ListItem>
            <ListItem>Follow instructions from tour guides and staff</ListItem>
            <ListItem>Respect local customs, traditions, and regulations</ListItem>
            <ListItem>Take care of personal belongings</ListItem>
            <ListItem>Inform us of any medical conditions or dietary requirements</ListItem>
          </List>
        </Section>

        <Section>
          <SectionTitle>6. Liability</SectionTitle>
          <Paragraph>
            Travulaa acts as an agent for various service providers including hotels, transportation, and activity operators. We are not liable for any loss, injury, or damage caused by these third-party providers.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>7. Force Majeure</SectionTitle>
          <Paragraph>
            Travulaa shall not be liable for any failure to perform due to circumstances beyond our control, including but not limited to natural disasters, strikes, war, government regulations, or pandemics.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>8. Changes to Itinerary</SectionTitle>
          <Paragraph>
            We reserve the right to modify itineraries due to weather conditions, safety concerns, or other unforeseen circumstances. We will make every effort to provide suitable alternatives.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>9. Governing Law</SectionTitle>
          <Paragraph>
            These terms and conditions are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>10. Contact Information</SectionTitle>
          <Paragraph>
            For questions about these terms, please contact us at:
          </Paragraph>
          <List>
            <ListItem>Email: legal@travulaa.com</ListItem>
            <ListItem>Phone: +91 98765 43210</ListItem>
            <ListItem>Address: 123 Travel Street, Mumbai, Maharashtra 400001</ListItem>
          </List>
        </Section>
      </ContentWrapper>
    </PageContainer>
  );
};

export default TermsPage;

