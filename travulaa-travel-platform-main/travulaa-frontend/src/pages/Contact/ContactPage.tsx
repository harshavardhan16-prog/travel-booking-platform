/**
 * Contact Page
 * Contact form and information
 */
import { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { theme } from '../../styles/theme';

const PageContainer = styled.div`
  min-height: 100vh;
  padding: ${theme.spacing(12)} ${theme.spacing(3)} ${theme.spacing(6)};
  background: ${theme.colors.background.default};
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled(motion.div)`
  text-align: center;
  margin-bottom: ${theme.spacing(8)};
`;

const Title = styled.h1`
  font-size: ${theme.typography.fontSize.xxlarge};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(2)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 4.8rem;
  }
`;

const Subtitle = styled.p`
  font-size: ${theme.typography.fontSize.large};
  color: ${theme.colors.text.secondary};
  max-width: 700px;
  margin: 0 auto;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${theme.spacing(6)};

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ContactInfo = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing(4)};
`;

const InfoCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(4)};
  box-shadow: ${theme.shadows.medium};
  display: flex;
  gap: ${theme.spacing(3)};
  align-items: flex-start;
`;

const IconWrapper = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.secondary.main} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.8rem;
  flex-shrink: 0;
`;

const InfoContent = styled.div`
  flex: 1;
`;

const InfoTitle = styled.h3`
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing(1)};
`;

const InfoText = styled.p`
  font-size: ${theme.typography.fontSize.normal};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

const FormCard = styled(motion.div)`
  background: ${theme.colors.background.paper};
  border-radius: ${theme.borderRadius.large};
  padding: ${theme.spacing(4)};
  box-shadow: ${theme.shadows.large};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing(3)};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing(1)};
`;

const Label = styled.label`
  font-size: ${theme.typography.fontSize.normal};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
`;

const Input = styled.input`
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

const TextArea = styled.textarea`
  padding: ${theme.spacing(1.5)} ${theme.spacing(2)};
  border: 2px solid ${theme.colors.border.light};
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.normal};
  min-height: 150px;
  resize: vertical;
  font-family: inherit;
  transition: border ${theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary.main};
  }

  &::placeholder {
    color: ${theme.colors.text.disabled};
  }
`;

const SubmitButton = styled(motion.button)`
  padding: ${theme.spacing(2)} ${theme.spacing(4)};
  background: ${theme.colors.primary.main};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.borderRadius.medium};
  font-size: ${theme.typography.fontSize.large};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: pointer;
  transition: background ${theme.transitions.normal};

  &:hover {
    background: ${theme.colors.primary.dark};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      toast.success('✅ Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setLoading(false);
    }, 1500);
  };

  return (
    <PageContainer>
      <ContentWrapper>
        <Header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Title>Get In Touch</Title>
          <Subtitle>
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </Subtitle>
        </Header>

        <ContentGrid>
          <ContactInfo
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <InfoCard
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <IconWrapper>📍</IconWrapper>
              <InfoContent>
                <InfoTitle>Visit Us</InfoTitle>
                <InfoText>
                  123 Travel Street<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </InfoText>
              </InfoContent>
            </InfoCard>

            <InfoCard
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <IconWrapper>📧</IconWrapper>
              <InfoContent>
                <InfoTitle>Email Us</InfoTitle>
                <InfoText>
                  General: info@travulaa.com<br />
                  Support: support@travulaa.com<br />
                  Bookings: bookings@travulaa.com
                </InfoText>
              </InfoContent>
            </InfoCard>

            <InfoCard
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <IconWrapper>📞</IconWrapper>
              <InfoContent>
                <InfoTitle>Call Us</InfoTitle>
                <InfoText>
                  +91 98765 43210<br />
                  +91 98765 43211<br />
                  Mon-Sat: 9:00 AM - 7:00 PM
                </InfoText>
              </InfoContent>
            </InfoCard>

            <InfoCard
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <IconWrapper>🌐</IconWrapper>
              <InfoContent>
                <InfoTitle>Social Media</InfoTitle>
                <InfoText>
                  Follow us for updates:<br />
                  Facebook | Instagram | Twitter<br />
                  @travulaaofficial
                </InfoText>
              </InfoContent>
            </InfoCard>
          </ContactInfo>

          <FormCard
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="message">Message *</Label>
                <TextArea
                  id="message"
                  name="message"
                  placeholder="Tell us more..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <SubmitButton
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </SubmitButton>
            </Form>
          </FormCard>
        </ContentGrid>
      </ContentWrapper>
    </PageContainer>
  );
};

export default ContactPage;

